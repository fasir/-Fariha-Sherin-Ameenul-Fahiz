/**
 * Everything guests read on the invitation is edited here.
 * Optional fields left as "" are simply not shown.
 */
export const wedding = {
  bride: {
    name: "Fariha Sherin",
    parents: "", // e.g. "D/o Mr. Father & Mrs. Mother"
    address: "", // e.g. "Place, Address"
  },
  groom: {
    name: "Ameenul Fahiz",
    parents: "", // e.g. "S/o Mr. Father & Mrs. Mother"
    address: "",
  },

  date: "2026-12-24", // YYYY-MM-DD
  time: "", // 24-hour "HH:MM", e.g. "11:30". Shown under "Nikkah" and used by the countdown.
  utcOffset: "+05:30", // India

  venue: "PVM Convention CENTRE",
  mapUrl: "https://maps.app.goo.gl/gwPKuD4XW36Giz3X8",
};

const day = new Date(`${wedding.date}T00:00:00Z`);
const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(day);

const dayNumber = day.getUTCDate();
const suffix =
  dayNumber >= 11 && dayNumber <= 13 ? "th" : (["th", "st", "nd", "rd"][dayNumber % 10] ?? "th");

const [year, month, date] = wedding.date.split("-");

function formatTime(time: string) {
  if (!time) return "";
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export const display = {
  scratch: [`${dayNumber}${suffix}`, format({ month: "short" }).toUpperCase(), year],
  dotted: `${date}.${month}.${year}`,
  weekday: format({ weekday: "long" }),
  long: `${dayNumber} ${format({ month: "long" })} ${year}`,
  time: formatTime(wedding.time),
  /** Moment the countdown reaches zero (start of the day until a time is set). */
  startsAt: new Date(`${wedding.date}T${wedding.time || "00:00"}:00${wedding.utcOffset}`).getTime(),
};
