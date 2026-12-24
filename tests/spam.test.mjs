import test from "node:test";
import assert from "node:assert/strict";
import { looksLikeSpam, emailDecision } from "../src/lib/spam.ts";

test("flags link spam, keeps ordinary messages", () => {
  assert.equal(looksLikeSpam({ Name: "Ada", Message: "See www.example.org please" }), false);
  assert.equal(looksLikeSpam({ Name: "http://buy.example", Message: "hi" }), true);
  assert.equal(looksLikeSpam({ Name: "Ada", Message: "http://a http://b http://c" }), true);
});

test("two ordinary links are not spam", () => {
  const Message = "https://www.facebook.com/x and https://www.youtube.com/y";
  assert.equal(looksLikeSpam({ Name: "Ada", Message }), false);
});

test("warns once past the cap, even if the count jumps", async () => {
  let flag = null;
  const warned = { get: async () => flag, set: async () => { flag = "1"; } };
  const out = [];
  for (const n of [30, 34, 35]) out.push(await emailDecision(n, warned));
  assert.deepEqual(out, ["send", "notice", "skip"]);
});

test("still warns when the flag store fails", async () => {
  const broken = async () => { throw new Error("kv down"); };
  assert.equal(await emailDecision(31, { get: broken, set: broken }), "notice");
});
