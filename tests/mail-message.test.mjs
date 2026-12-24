import test from "node:test";
import assert from "node:assert/strict";
import { formEmail, deliver } from "../src/lib/mail-message.ts";

test("goes to the church and leaves out empty fields", () => {
  const m = formEmail("Visit request", { Name: "Ada", Phone: "", Note: undefined }, "ada@example.org");
  assert.equal(m.to, "ologundeomotola@gmail.com");
  assert.match(m.text, /^Visit request\n\nName: Ada\n\n/);
  assert.doesNotMatch(m.text, /Phone/);
  assert.equal(m.replyTo, "ada@example.org");
});

test("keeps visitor text out of the headers", () => {
  const m = formEmail("Message from x\r\nBcc: a@b.co", {}, "a@b.co\r\nBcc: c@d.co");
  assert.equal(m.subject, "[Website] Message from x Bcc: a@b.co");
  assert.equal("replyTo" in m, false);
});

test("retries without a rejected reply address", async () => {
  const sent = [];
  await deliver(async (m) => {
    sent.push(m);
    if (m.replyTo) throw new Error("E_VALIDATION_ERROR");
  }, formEmail("s", { Name: "Ada" }, "a@b..co"));
  assert.equal(sent.length, 2);
  assert.equal("replyTo" in sent[1], false);
});

test("says when long text was cut", () => {
  assert.match(formEmail("s", { Message: "x".repeat(4001) }).text, /full text in admin/);
});

test("shows visitor text as text, never as markup", () => {
  const { html } = formEmail("<img src=x>", { Message: '<a href="http://bad">click</a>' });
  assert.doesNotMatch(html, /<img|<a /);
});
