import { showToast } from "../app/toasts";
import { joinEvent } from "./alerts";
import { useCalendar } from "./calendar";
import { joinLink, type CalendarEvent } from "./meetings";

export function nextMeeting(events: readonly CalendarEvent[], now: number): CalendarEvent | null {
  const open = events.filter((e) => e.end > now && joinLink(e)).sort((a, b) => a.start - b.start);
  return open[0] ?? null;
}

export function joinNextMeeting(windowId: string) {
  const event = nextMeeting(useCalendar.getState().events, Date.now());
  if (event) return joinEvent(event, false, windowId);
  showToast(windowId, "No Meeting to Join", "No event on your calendar has a meeting link.", { icon: "video" });
}
