import { useEffect, useState } from "react";

function showDate(date) {
  const time = new Date(date).toLocaleString("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  return `${time} ET`;
}

function WhiteHouse() {
  const [headlines, setHeadlines] = useState([]);

  useEffect(() => {
    async function getHeadlines() {
      try {
        const response = await fetch("/api/whitehouse");
        if (!response.ok) throw new Error("No headlines");
        setHeadlines(await response.json());
      } catch (error) {
        console.error(error);
      }
    }

    getHeadlines();
    const timer = setInterval(getHeadlines, 10 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  if (headlines.length === 0) return null;

  return (
    <section className="white-house">
      <h2>From the White House</h2>
      {headlines.map((headline) => (
        <p className="white-house-para" key={headline.link}>
          <a href={headline.link} target="_blank" rel="noreferrer">
            {headline.title}
          </a>
          <small>{showDate(headline.date)}</small>
        </p>
      ))}
    </section>
  );
}

export default WhiteHouse;