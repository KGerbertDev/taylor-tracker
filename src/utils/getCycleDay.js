const CYCLE = ["Buy Day", "Sell Day", "Sell Short Day"];

function getCycleDay(days) {
  const lows = days.slice(-10).map((day) => day.low);
  const buyIndex = lows.indexOf(Math.min(...lows));
  const daysSince = lows.length - buyIndex;

  return CYCLE[daysSince % 3];
}

export default getCycleDay;