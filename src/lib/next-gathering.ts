export type Service = { name: string; time: string; mode: string };

/** Day of week (0 = Sunday) and minutes after midnight. */
export type Moment = { day: number; minutes: number };

const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

/** Read a service's weekly slot from its name ("Monday Bible Study") and time ("7:00 PM"). */
export function serviceMoment(service: Service): Moment | null {
  const day = DAYS.findIndex((d) => service.name.toLowerCase().includes(d));
  const t = /(\d{1,2}):(\d{2})\s*([AP])\.?M/i.exec(service.time);
  if (day < 0 || !t) return null;
  const hours = (Number(t[1]) % 12) + (t[3].toUpperCase() === "P" ? 12 : 0);
  return { day, minutes: hours * 60 + Number(t[2]) };
}

/** The current day and time at the church, whatever zone the visitor or server is in. */
export function churchNow(date: Date = new Date()): Moment {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    day: DAYS.indexOf(get("weekday").toLowerCase()),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

const WEEK = 7 * 24 * 60;
/** A gathering stays on the card this long after it starts, so latecomers still see it. */
const IN_PROGRESS = 120;

/** Which gathering should the home page point a visitor to at `now`? */
export function nextGathering(services: Service[], now: Moment): Service | undefined {
  const minuteOfWeek = (m: Moment) => m.day * 24 * 60 + m.minutes;
  let best: Service | undefined;
  let bestWait = Infinity;
  for (const service of services) {
    const moment = serviceMoment(service);
    if (!moment) continue;
    // Minutes until it next ends its "in progress" window, wrapping around the week.
    const wait = (minuteOfWeek(moment) + IN_PROGRESS - minuteOfWeek(now) + WEEK) % WEEK || WEEK;
    if (wait < bestWait) {
      best = service;
      bestWait = wait;
    }
  }
  return best ?? services[0];
}
