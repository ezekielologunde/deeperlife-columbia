import test from "node:test";
import assert from "node:assert/strict";
import { churchNow, nextGathering } from "../src/lib/next-gathering.ts";

const services = [
  { name: "Sunday Worship Service", time: "9:30 AM", mode: "In Person" },
  { name: "Monday Bible Study", time: "7:00 PM", mode: "Zoom Only" },
  { name: "Friday Revival Hour", time: "7:00 PM", mode: "Zoom Only" },
];
const at = (iso) => nextGathering(services, churchNow(new Date(iso))).name.split(" ")[0];

test("picks the next gathering in Maryland time", () => {
  assert.equal(at("2026-12-26T12:00:00-05:00"), "Sunday"); // Saturday wraps to Sunday
  assert.equal(at("2026-12-27T11:29:00-05:00"), "Sunday"); // still in progress
  assert.equal(at("2026-12-27T11:30:00-05:00"), "Monday");
  assert.equal(at("2026-12-28T20:59:00-05:00"), "Monday");
  assert.equal(at("2026-12-28T21:00:00-05:00"), "Friday");
  assert.equal(at("2027-01-01T21:00:00-05:00"), "Sunday");
});

test("holds across daylight saving time", () => {
  assert.equal(at("2027-03-14T15:29:00Z"), "Sunday"); // 11:29 EDT
  assert.equal(at("2027-03-14T15:30:00Z"), "Monday");
  assert.equal(at("2026-11-01T16:29:00Z"), "Sunday"); // 11:29 EST
  assert.equal(at("2026-11-01T16:30:00Z"), "Monday");
});

test("falls back to the first service when none can be read", () => {
  assert.equal(nextGathering([{ name: "Vigil", time: "TBA", mode: "" }], { day: 2, minutes: 0 }).name, "Vigil");
});
