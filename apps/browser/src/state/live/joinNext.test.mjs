import assert from "node:assert/strict";
import { test } from "node:test";

const { nextMeeting } = await import("./joinNext.ts");

const event = (title, start, end, url = "") => ({ id: title, occurrence: title, title, start, end, url, location: "", notes: "" });

test("the next meeting is the earliest event that has not ended and has a meeting link", () => {
  const events = [
    event("ended", 0, 50, "https://meet.google.com/abc-defg-hij"),
    event("no link", 60, 200),
    event("later", 300, 400, "https://zoom.us/j/123456789"),
    event("now", 90, 150, "https://meet.google.com/xyz-abcd-efg"),
  ];
  assert.equal(nextMeeting(events, 100)?.title, "now");
  assert.equal(nextMeeting(events, 200)?.title, "later");
  assert.equal(nextMeeting(events, 500), null);
});
