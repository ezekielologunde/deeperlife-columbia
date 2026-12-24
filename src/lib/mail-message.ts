// Temporary: switch to deepercolumbia@gmail.com (here and in wrangler.jsonc)
// once that address is verified in Cloudflare.
export const CHURCH_INBOX = "ologundeomotola@gmail.com";
export const MAIL_FROM = { email: "website@deeperlifecolumbia.org", name: "Church website" };
const ADMIN_URL = "https://deeperlifecolumbia.org/admin";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const cut = (value: string) =>
  value.length > 4000 ? `${value.slice(0, 4000)} (cut; full text in admin)` : value;

/** The email the church gets for one form entry. Empty fields are left out. */
export function formEmail(
  subject: string,
  fields: Record<string, string | undefined>,
  replyTo?: string,
) {
  const reply = replyTo?.trim() ?? "";
  const title = subject.replace(/\s+/g, " ").trim().slice(0, 150);
  const rows = Object.entries(fields)
    .filter(([, value]) => value?.trim())
    .map(([label, value]) => [label, cut(value!.trim())]);
  // Only a plain address may become a header.
  const answerTo = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(reply) ? reply : "";
  const footer = [
    answerTo ? "Reply to this email to answer them." : "",
    `Every entry is also saved in the admin area: ${ADMIN_URL}`,
  ].filter(Boolean);

  return {
    from: MAIL_FROM,
    to: CHURCH_INBOX,
    subject: `[Website] ${title}`,
    text: [
      title,
      "",
      ...rows.map(([label, value]) => `${label}: ${value}`),
      "",
      ...footer,
    ].join("\n"),
    html: `<div style="font-family:Arial,sans-serif;font-size:16px;color:#1f2937;max-width:560px">
<h2 style="color:#17365d;border-bottom:3px solid #c4141d;padding-bottom:8px">${escapeHtml(title)}</h2>
<table style="border-collapse:collapse;width:100%">${rows
      .map(
        ([label, value]) =>
          `<tr><th style="text-align:left;vertical-align:top;padding:6px 16px 6px 0;color:#17365d">${escapeHtml(label)}</th><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
      )
      .join("")}</table>
<p style="font-size:13px;color:#6b7280">${footer.map(escapeHtml).join("<br>")}</p></div>`,
    ...(answerTo ? { replyTo: answerTo } : {}),
  };
}

type Message = ReturnType<typeof formEmail>;

/** A reply address the mail service rejects must not lose the whole email. */
export async function deliver(send: (m: Message) => Promise<unknown>, message: Message) {
  try {
    await send(message);
  } catch (err) {
    if (!message.replyTo) throw err;
    const rest = { ...message };
    delete rest.replyTo;
    await send(rest);
  }
}
