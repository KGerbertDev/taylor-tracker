const ADDRESS = "https://nfs.faireconomy.media/ff_calendar_thisweek.json";
const ONE_HOUR = 60 * 60 * 1000;

let saved = null;
let savedAt = 0;

async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");

  try {
    if (!saved || Date.now() - savedAt > ONE_HOUR) {
      const response = await fetch(ADDRESS);
      if (!response.ok) throw new Error(`Calendar answered ${response.status}`);

      const events = await response.json();
      saved = events
        .filter((event) => event.country === "USD" && event.impact === "High")
        .map((event) => ({ title: event.title, date: event.date }));
      savedAt = Date.now();
    }

    res.setHeader("Cache-Control", "s-maxage=3600");
    res.end(JSON.stringify(saved));
  } catch (error) {
    console.error(error);
    res.statusCode = 502;
    res.end(JSON.stringify({ error: "Could not get the news" }));
  }
}

export default handler;