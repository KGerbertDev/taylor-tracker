export const CYCLE = ["Buy day", "Sell day", "Short sale day"];

const round = (number) => Math.round(number * 100) / 100;

// Finds the day with the lowest low in the last 10 finished days
export function findStartDay(days) {
  const recent = days.filter((day) => !day.live).slice(-10);
  if (recent.length === 0) return "";
  return recent.reduce((lowest, day) => (day.low < lowest.low ? day : lowest))
    .date;
}

// Adds the cycle label, rally and decline to every day
export function addTaylor(days, startDate) {
  const start = days.findIndex((day) => day.date === startDate);

  return days.map((day, i) => {
    const before = days[i - 1];
    return {
      ...day,
      label: start !== -1 && i >= start ? CYCLE[(i - start) % 3] : "",
      rally: before ? round(day.high - before.low) : null,
      decline: before ? round(before.high - day.low) : null,
    };
  });
}

export function nextLabel(label) {
  return label ? CYCLE[(CYCLE.indexOf(label) + 1) % 3] : "";
}
