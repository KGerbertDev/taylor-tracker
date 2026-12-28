import { useEffect, useState } from "react";

const SIX_HOURS = 6 * 60 * 60 * 1000;

function newYork(date, options) {
  return date.toLocaleString("en-US", {
    timeZone: "America/New_York",
    ...options,
  });
}

function getDay(date) {
  return newYork(date, { month: "numeric", day: "numeric" });
}

function describe(event) {
  const date = new Date(event.date);
  const weekday = newYork(date, { weekday: "short" });
  const time = newYork(date, { hour: "numeric", minute: "2-digit" });
  return `${event.title}, ${weekday} ${time} ET`;
}

function NewsBar() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getNews() {
      try {
        const response = await fetch("/api/news");
        if (!response.ok) throw new Error("No news");
        setEvents(await response.json());
        setError(false);
      } catch {
        setError(true);
      }
    }

    getNews();
    const timer = setInterval(getNews, 10 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  if (error) {
    return (
      <div className="news">
        <p>Could not check for red folder news.</p>
      </div>
    );
  }
  if (!events) return null;

  const now = new Date();
  const today = getDay(new Date(now.getTime() + SIX_HOURS));
  const upcoming = events.filter((event) => new Date(event.date) > now);
  const todays = upcoming.filter(
    (event) => getDay(new Date(event.date)) === today
  );

  if (todays.length > 0) {
    return (
      <div className="news news-today">
        <p>Red folder news today:</p>
        {todays.map((event) => (
          <p key={event.title + event.date}>{describe(event)}</p>
        ))}
      </div>
    );
  }

  return (
    <div className="news">
      <p>No red folder news ahead today.</p>
      {upcoming.length > 0 && <p>Next: {describe(upcoming[0])}</p>}
    </div>
  );
}

export default NewsBar;
