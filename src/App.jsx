import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import PastDates from "./components/PastDates.jsx";
import TaylorNumbers from "./components/TaylorNumbers.jsx";
import getNumbers from "./utils/getNumbers.js";
import getCycleDay from "./utils/getCycleDay.js";
import Instructions from "./components/Instructions.jsx";
import NewsBar from "./components/NewsBar.jsx";
import AlertButton from "./components/AlertButton.jsx";
import WhiteHouse from "./components/WhiteHouse.jsx";

function App() {
  const [market, setMarket] = useState("ES");
  const [days, setDays] = useState([]);
  const [price, setPrice] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setDays([]);
    setError("");

    async function getDays() {
      try {
        const response = await fetch(`/api/prices?market=${market}`);
        if (!response.ok) throw new Error("No prices");
        const data = await response.json();
        if (ignore) return;
        setDays(data.days);
setPrice(data.price);
        setError("");
      } catch {
        if (!ignore) setError("Prices did not load. Refresh to try again.");
      }
    }

    getDays();
    const timer = setInterval(getDays, 1 * 60 * 1000);
    return () => {
      ignore = true;
      clearInterval(timer);
    };
  }, [market]);

  const previousDay = days[days.length - 1];

    return (
    <>
      <Navbar market={market} setMarket={setMarket} />

      <main>
        {error && <p>{error}</p>}
        {!error && days.length === 0 && <p>Loading {market} prices...</p>}

        {days.length > 0 && (
          <>
          <Instructions />
            <TaylorNumbers
  title={
    <>
      {market} next session <span>(after {previousDay.date})</span>
    </>
  }
  numbers={getNumbers(previousDay)}
  cycleDay={getCycleDay(days)}
  price={price}
  market={market}
/>
<NewsBar />
<AlertButton />
<WhiteHouse />
<PastDates days={days} />
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;