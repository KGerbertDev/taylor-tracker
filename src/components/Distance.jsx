import { TICKS, countTicks } from "../utils/ticks.js";

function Distance({ name, high, number, low, price, market }) {
  const { size, value } = TICKS[market];

  const levels = [
    { label: `${name} high`, ticks: countTicks(high, price, size) },
    { label: `${name} number`, ticks: countTicks(number, price, size) },
    { label: `${name} low`, ticks: countTicks(low, price, size) },
  ];

  return (
    <div className="distance">
      <p>
        <strong>{price.toFixed(2)}</strong>
        <strong>Ticks</strong>
        <strong>Price</strong>
      </p>
      {levels.map((level) => (
        <p key={level.label}>
          <span>{level.label}</span>
          <span>
            {level.ticks > 0 && "+"}
            {level.ticks}
          </span>
          <span>
            {Math.abs(level.ticks * value).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </span>
        </p>
      ))}
      <small>10 min delayed. Price is for 1 contract.</small>
    </div>
  );
}

export default Distance;