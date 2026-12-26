import { useEffect, useState } from "react";
import MarketTabs from "./components/MarketTabs.jsx";
import Summary from "./components/Summary.jsx";
import PriceTable from "./components/PriceTable.jsx";
import { addTaylor, findStartDay } from "./utils/taylor.js";

const FIVE_MINUTES = 5 * 60 * 1000;

function App() {
  const [market, setMarket] = useState("ES");
  const [days, setDays] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [updated, setUpdated] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setDays([]);
    setError("");
    setUpdated("");
    setStartDate("");

    async function getPrices() {
      try {
        const response = await fetch(`/api/prices?market=${market}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
        if (ignore) return;

        const saved = localStorage.getItem(`start-${market}`);
        const stillThere = data.days.some((day) => day.date === saved);
        const start = stillThere ? saved : findStartDay(data.days);
        localStorage.setItem(`start-${market}`, start);

        setStartDate(start);
        setDays(data.days);
        setUpdated(new Date().toLocaleTimeString());
        setError("");
      } catch {
        if (!ignore) setError("Prices did not load. Trying again in 5 minutes.");
      }
    }

    getPrices();
    const timer = setInterval(getPrices, FIVE_MINUTES);
    return () => {
      ignore = true;
      clearInterval(timer);
    };
  }, [market]);

  function changeStart(date) {
    localStorage.setItem(`start-${market}`, date);
    setStartDate(date);
  }

  const rows = addTaylor(days, startDate).reverse();

  return (
    <main>
      <header>
        <h1>Taylor Tracker</h1>
        <MarketTabs market={market} setMarket={setMarket} />
      </header>

      {error && <p className="error">{error}</p>}
      {!error && rows.length === 0 && <p>Loading {market} prices...</p>}

      {rows.length > 0 && (
        <>
          <Summary today={rows[0]} />
          <label>
            First buy day{" "}
            <select
              value={startDate}
              onChange={(event) => changeStart(event.target.value)}
            >
              {rows.map((day) => (
                <option key={day.date}>{day.date}</option>
              ))}
            </select>
          </label>
          <PriceTable rows={rows} />
          <p className="note">
            Updated {updated}. Prices from Yahoo Finance, may be delayed.
          </p>
        </>
      )}
    </main>
  );
}

export default App;
