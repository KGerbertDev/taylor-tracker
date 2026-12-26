import { nextLabel } from "../utils/taylor.js";

function Summary({ today }) {
  return (
    <section className="summary">
      <div>
        <span>
          {today.date}
          {today.live && " (still trading)"}
        </span>
        <strong>{today.label || "Not counted"}</strong>
      </div>
      <div>
        <span>Next session</span>
        <strong>{nextLabel(today.label) || "Not counted"}</strong>
      </div>
      <div>
        <span>{today.live ? "Latest price" : "Close"}</span>
        <strong>{today.close.toLocaleString()}</strong>
      </div>
    </section>
  );
}

export default Summary;
