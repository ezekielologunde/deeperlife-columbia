import test from "node:test";
import assert from "node:assert/strict";
import { readVisit, visitBody } from "../src/lib/visit.ts";

const form = (entries) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(entries)) f.set(k, v);
  return f;
};

test("trims, caps and drops a malformed date", () => {
  const v = readVisit(form({ name: "  Ada  ", note: "x".repeat(5000), date: "next week" }));
  assert.equal(v.name, "Ada");
  assert.equal(v.note.length, 1000);
  assert.equal(v.date, "");
  assert.equal(v.meet, false);
});

test("writes a readable message", () => {
  const v = readVisit(form({ date: "2027-01-03", party: "2 adults, 1 child", meet: "on" }));
  assert.equal(
    visitBody(v),
    "Coming on: 2027-01-03\nWho is coming: 2 adults, 1 child\nPlease have someone meet me at the door.",
  );
});
