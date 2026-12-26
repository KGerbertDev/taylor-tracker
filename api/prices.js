// Runs on the server, not in the browser.
// Browsers are blocked from calling Yahoo directly, so this file does it.
const SYMBOLS = { ES: "ES=F", NQ: "NQ=F", YM: "YM=F" };

const newYorkDate = (date) =>
  date.toLocaleDateString("en-CA", { timeZone: "America/New_York" });

const newYorkHour = (date) =>
  Number(
    date.toLocaleString("en-US", {
      timeZone: "America/New_York",
      hour: "numeric",
      hourCycle: "h23",
    })
  );

const round = (number) => Math.round(number * 100) / 100;

export default async function handler(req, res) {
  const symbol = Object.hasOwn(SYMBOLS, req.query.market)
    ? SYMBOLS[req.query.market]
    : null;

  if (!symbol) {
    return res.status(400).json({ error: "Market must be ES, NQ or YM" });
  }

  try {
    const response = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?range=6mo&interval=1d`,
      { headers: { "User-Agent": "Mozilla/5.0" } }
    );
    if (!response.ok) throw new Error(`Yahoo answered ${response.status}`);

    const json = await response.json();
    const result = json.chart.result[0];
    const prices = result.indicators.quote[0];
    const now = new Date();
    const byDate = {};

    result.timestamp.forEach((seconds, i) => {
      const date = newYorkDate(new Date(seconds * 1000));
      const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
      const day = {
        date,
        open: prices.open[i],
        high: prices.high[i],
        low: prices.low[i],
        close: prices.close[i],
      };
      const values = [day.open, day.high, day.low, day.close];
      if (values.some((value) => value == null)) return; // market was closed
      if (weekday === 0 || weekday === 6) return; // skip weekends

      byDate[date] = {
        date,
        open: round(day.open),
        high: round(day.high),
        low: round(day.low),
        close: round(day.close),
        // The futures session ends at 5 PM New York time
        live:
          date > newYorkDate(now) ||
          (date === newYorkDate(now) && newYorkHour(now) < 17),
      };
    });

    const days = Object.values(byDate).sort((a, b) =>
      a.date.localeCompare(b.date)
    );
    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
    return res.status(200).json({ days });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "Could not get prices from Yahoo" });
  }
}
