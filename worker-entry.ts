// Wraps the OpenNext worker so the daily devotional sync (formerly a Vercel cron) runs from a Cloudflare Cron Trigger.
// @ts-ignore generated at build time
import openNext from "./.open-next/worker.js";

type Env = { WORKER_SELF_REFERENCE: Fetcher; CRON_SECRET?: string };

export default {
  fetch: openNext.fetch,
  async scheduled(_controller: ScheduledController, env: Env, ctx: ExecutionContext) {
    const headers: Record<string, string> = {};
    if (env.CRON_SECRET) headers.authorization = `Bearer ${env.CRON_SECRET}`;
    ctx.waitUntil(
      env.WORKER_SELF_REFERENCE.fetch("https://deeperlifecolumbia.org/api/cron/sync-devotional", { headers }).then(async (r) => {
        if (!r.ok) console.error("devotional sync failed", r.status, await r.text());
      }),
    );
  },
};
