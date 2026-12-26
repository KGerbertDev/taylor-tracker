import { useState } from "react";
import TaylorNumbers from "./TaylorNumbers.jsx";
import getNumbers from "../utils/getNumbers.js";

function PastDates({ days }) {
  const [active, setActive] = useState(null);

  return (
    <section>
      <h2>Past dates</h2>
      <div className="dates">
        {days.map((day, index) => (
          <div
            key={day.date}
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
          >
            <button onClick={() => setActive(index)}>{day.date}</button>

            {active === index && index > 0 && (
              <div className="popup">
                <TaylorNumbers
                  title={`Numbers for ${day.date}`}
                  numbers={getNumbers(days[index - 1])}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default PastDates;