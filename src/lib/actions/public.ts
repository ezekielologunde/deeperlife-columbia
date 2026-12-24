"use server";

import { db } from "@/lib/db/client";
import { messages, subscribers, testimonies, eventRsvps } from "@/lib/db/schema";
import { readVisit, visitBody, type VisitValues } from "@/lib/visit";
import { emailChurch } from "@/lib/mail";
import { tooMany } from "@/lib/guard";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type FormState = { success: boolean; error?: string };

const SLOW_DOWN = "Too many tries. Please wait a minute and send again.";

/** A trimmed, length-capped form field. */
function field(formData: FormData, key: string, max: number) {
  return String(formData.get(key) ?? "").trim().slice(0, max);
}

// Honeypot: a field named "website" that's hidden from real visitors via
// CSS. Bots that auto-fill every input trip it; humans never see it.
function isBot(formData: FormData) {
  return String(formData.get("website") ?? "").trim().length > 0;
}

// Best-effort push notification via ntfy.sh — never throws, so a failed
// notification can't block or mask the actual form submission.
async function notify(title: string, body: string) {
  const topic = process.env.NTFY_TOPIC;
  if (!topic) return;
  try {
    await fetch(`https://ntfy.sh/${topic}`, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
        Title: title,
        Priority: "default",
        Tags: "bell",
      },
      body,
    });
  } catch {
    // Best-effort only.
  }
}

export async function submitMessage(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  if (isBot(formData)) return { success: true };
  if (await tooMany()) return { success: false, error: SLOW_DOWN };

  const name = field(formData, "name", 100);
  const email = field(formData, "email", 200);
  const phone = field(formData, "phone", 40);
  const category = (field(formData, "category", 20) || "general");
  const body = field(formData, "body", 20000);

  if (!name || !email || !body) {
    return { success: false, error: "Please fill in your name, email, and message." };
  }

  try {
    await db.insert(messages).values({
      name,
      email,
      phone: phone || null,
      category,
      body,
    });
  } catch {
    return { success: false, error: "Something went wrong. Please try again." };
  }

  emailChurch(
    `${category === "prayer" ? "Prayer request" : "Website message"} from ${name}`,
    { Name: name, Email: email, Phone: phone, Type: category, Message: body },
    email,
  );

  await notify(
    "New message received",
    `${name} (${category}): ${body.slice(0, 200)}`,
  );

  return { success: true };
}

export type VisitState = FormState & { values?: VisitValues };

export async function submitVisit(
  _prevState: VisitState,
  formData: FormData,
): Promise<VisitState> {
  if (isBot(formData)) return { success: true };
  if (await tooMany()) return { success: false, error: SLOW_DOWN, values: readVisit(formData) };

  const values = readVisit(formData);
  if (!values.name || !values.email.includes("@")) {
    return { success: false, error: "Please fill in your name and email.", values };
  }

  try {
    await db.insert(messages).values({
      name: values.name,
      email: values.email,
      phone: values.phone || null,
      category: "visit",
      body: visitBody(values),
    });
  } catch {
    return { success: false, error: "Something went wrong. Please try again.", values };
  }

  emailChurch(
    `Visit request from ${values.name}`,
    { Name: values.name, Email: values.email, Phone: values.phone, Details: "\n" + visitBody(values) },
    values.email,
  );

  // Push topics can be read by anyone who knows the name, so send no details.
  await notify("New visit request", "Open the admin Messages page to read it.");

  return { success: true };
}

export async function submitSubscriber(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  if (isBot(formData)) return { success: true };
  if (await tooMany()) return { success: false, error: SLOW_DOWN };

  const email = field(formData, "email", 200);

  if (!email || !email.includes("@")) {
    return { success: false, error: "Please enter a valid email address." };
  }

  try {
    await db.insert(subscribers).values({ email });
  } catch (err) {
    if ((err as { code?: string }).code === "23505") {
      return { success: true };
    }
    return { success: false, error: "Something went wrong. Please try again." };
  }

  emailChurch("New newsletter sign-up", { Email: email }, email);

  return { success: true };
}

export async function submitTestimony(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  if (isBot(formData)) return { success: true };
  if (await tooMany()) return { success: false, error: SLOW_DOWN };

  const name = field(formData, "name", 100);
  const content = field(formData, "content", 20000);

  if (!name || !content) {
    return { success: false, error: "Please share your name and testimony." };
  }

  try {
    await db.insert(testimonies).values({ name, content });
  } catch {
    return { success: false, error: "Something went wrong. Please try again." };
  }

  emailChurch(`Testimony from ${name} (waiting for approval)`, { Name: name, Testimony: content });

  return { success: true };
}

export async function submitRsvp(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  if (isBot(formData)) return { success: true };
  if (await tooMany()) return { success: false, error: SLOW_DOWN };

  const name = field(formData, "name", 100);
  const email = field(formData, "email", 200);
  const phone = field(formData, "phone", 40);
  const asked = Number(formData.get("guests") ?? 1);
  const guests = Number.isFinite(asked) && asked > 0 ? Math.min(Math.round(asked), 50) || 1 : 1;
  const eventId = String(formData.get("event_id") ?? "");
  const eventTitle = field(formData, "event_title", 200);

  if (!name || !email || !eventTitle) {
    return { success: false, error: "Please fill in your name and email." };
  }

  try {
    await db.insert(eventRsvps).values({
      event_id: UUID_RE.test(eventId) ? eventId : null,
      event_title: eventTitle,
      name,
      email,
      phone: phone || null,
      guests,
    });
  } catch {
    return { success: false, error: "Something went wrong. Please try again." };
  }

  emailChurch(
    `RSVP for ${eventTitle}`,
    { Name: name, Email: email, Phone: phone, Guests: String(guests), Event: eventTitle },
    email,
  );

  await notify(
    "New event RSVP",
    `${name} — ${eventTitle} (${guests} guest${guests === 1 ? "" : "s"})`,
  );

  return { success: true };
}
