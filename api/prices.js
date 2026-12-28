const SYMBOLS = { ES: "ES=F", NQ: "NQ=F", YM: "YM=F" };


function newYork(date, options) {
  return date.toLocaleString("en-US", {
    timeZone: "America/New_York",
    hourCycle: "h23",
    ...options,
  });
}

function getDate(date) {
  return newYork(date, { month: "numeric", day: "numeric" });
}

function getHour(date) {
  return Number(newYork(date, { hour: "numeric" }));
}

async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");
  const params = new URL(req.url, "http://localhost").searchParams;
  const symbol = SYMBOLS[params.get("market")] || SYMBOLS.ES;
  const address = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?range=1mo&interval=1d`;

  try {
    const response = await fetch(address, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    if (!response.ok) throw new Error(`Yahoo answered ${response.status}`);

    const data = await response.json();
    const result = data.chart.result[0];
    const prices = result.indicators.quote[0];
    const now = new Date();
    const days = [];

    result.timestamp.forEach((seconds, i) => {
      const time = new Date(seconds * 1000);
      const date = getDate(time);
      const weekday = newYork(time, { weekday: "short" });
      const stillTrading = date === getDate(now) && getHour(now) < 17;

      if (prices.close[i] == null) return;
      if (weekday === "Sat" || weekday === "Sun") return;
      if (stillTrading || getHour(time) >= 18) return;

      days.push({
        date: date,
        high: prices.high[i],
        low: prices.low[i],
        close: prices.close[i],
      });
    });

    const price = result.meta.regularMarketPrice;

    res.end(JSON.stringify({ price: price, days: days.slice(-11) }));
  } catch (error) {
    console.error(error);
    res.statusCode = 502;
    res.end(JSON.stringify({ error: "Could not get prices" }));
  }
}

export default handler;