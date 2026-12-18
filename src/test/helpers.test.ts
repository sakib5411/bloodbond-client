import assert from "node:assert/strict";
import test from "node:test";
import { BLOOD_GROUPS, DONATION_STATUSES, STATUS_LABELS, STATUS_STYLES } from "../lib/constants.ts";
import { formatDate, formatMoney, formatTime, initials, monthLabel } from "../lib/format.ts";
import { DISTRICTS, LOCATIONS, upazilasFor } from "../lib/locations.ts";

test("all eight blood groups are available in the required order", () => {
  assert.deepEqual([...BLOOD_GROUPS], ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]);
});

test("donation statuses cover the full lifecycle with labels and styles", () => {
  assert.deepEqual(DONATION_STATUSES, ["pending", "inprogress", "done", "canceled"]);
  for (const status of DONATION_STATUSES) {
    assert.ok(STATUS_LABELS[status], `${status} needs a label`);
    assert.ok(STATUS_STYLES[status], `${status} needs a badge style`);
  }
});

test("Bangladesh location data includes 64 districts with upazilas", () => {
  assert.equal(LOCATIONS.length, 64);
  assert.equal(DISTRICTS.length, 64);
  assert.ok(LOCATIONS.every((district) => district.upazilas.length > 0));
  assert.ok(DISTRICTS.includes("Dhaka"));
  assert.ok(upazilasFor("Dhaka").includes("Savar"));
  assert.deepEqual(upazilasFor("Unknown District"), []);
});

test("formatTime converts 24-hour values into readable 12-hour time", () => {
  assert.equal(formatTime("09:30"), "9:30 AM");
  assert.equal(formatTime("15:00"), "3:00 PM");
  assert.equal(formatTime("00:00"), "12:00 AM");
  assert.equal(formatTime("12:15"), "12:15 PM");
});

test("formatDate and monthLabel produce compact display values", () => {
  assert.match(formatDate("2026-12-25"), /Dec 25, 2026/);
  assert.match(formatDate("2026-12-25", false), /Dec 25/);
  assert.equal(monthLabel("2026-12"), "Dec 26");
});

test("money and initials helpers handle community data", () => {
  assert.equal(formatMoney(12500), "12,500");
  assert.equal(initials("Sakib Hossen"), "SH");
  assert.equal(initials("Ayesha"), "A");
});
