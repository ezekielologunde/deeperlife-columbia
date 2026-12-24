import { count, gte } from "drizzle-orm";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { db } from "@/lib/db/client";
import { messages, subscribers, testimonies, eventRsvps } from "@/lib/db/schema";
import { deliver, formEmail } from "@/lib/mail-message";
import { DAILY_EMAIL_CAP, emailDecision, looksLikeSpam } from "@/lib/spam";

type Mailer = { send(message: ReturnType<typeof formEmail>): Promise<unknown> };

type Flags = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options: { expirationTtl: number }): Promise<void>;
};

/** Entries saved in the last 24 hours that would be emailed; link spam is left out. */
async function entriesToday() {
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const [sent, praise, rsvps, [signups]] = await Promise.all([
    db.select({ Name: messages.name, Message: messages.body }).from(messages)
      .where(gte(messages.created_at, since)).limit(500),
    db.select({ Name: testimonies.name, Message: testimonies.content }).from(testimonies)
      .where(gte(testimonies.created_at, since)).limit(500),
    db.select({ Name: eventRsvps.name }).from(eventRsvps)
      .where(gte(eventRsvps.created_at, since)).limit(500),
    db.select({ n: count() }).from(subscribers).where(gte(subscribers.created_at, since)),
  ]);
  return [...sent, ...praise, ...rsvps].filter((row) => !looksLikeSpam(row)).length + signups.n;
}

/**
 * Email a form entry to the church. Best effort: the entry is already saved,
 * so the visitor never waits for the mail or sees it fail.
 */
export function emailChurch(...args: Parameters<typeof formEmail>) {
  const log = (err: unknown) =>
    console.error("Form email not sent:", (err as { code?: string }).code ?? err);
  try {
    if (looksLikeSpam(args[1])) return;
    const { env, ctx } = getCloudflareContext();
    const mailer = (env as unknown as { FORM_MAIL: Mailer }).FORM_MAIL;
    const send = async () => {
      // If the count fails, send: the per-visitor limit still applies.
      const kv = (env as unknown as { NEXT_INC_CACHE_KV: Flags }).NEXT_INC_CACHE_KV;
      const decision = await emailDecision(await entriesToday().catch(() => 0), {
        get: () => kv.get("form-mail-paused"),
        set: () => kv.put("form-mail-paused", "1", { expirationTtl: 24 * 60 * 60 }),
      });
      if (decision === "skip") return;
      const message =
        decision === "send"
          ? formEmail(...args)
          : formEmail("Email paused: unusually many form entries", {
              Why: `More than ${DAILY_EMAIL_CAP} entries in 24 hours. New ones are saved in admin but not emailed until it calms down.`,
            });
      await deliver((m) => mailer.send(m), message);
    };
    ctx.waitUntil(send().catch(log));
  } catch (err) {
    log(err);
  }
}
