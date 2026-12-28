import NumberBox from "./NumberBox.jsx";
import Distance from "./Distance.jsx";

function Envelope({ name, high, number, low, price, market }) {
  return (
    <div className={`envelope ${name.toLowerCase()}-box`} tabIndex="0">
      <h3>{name} envelope</h3>
      <NumberBox title={`${name} high`} number={high} />
      <NumberBox title={`${name} number`} number={number} />
      <NumberBox title={`${name} low`} number={low} />
      {price && (
        <Distance
          name={name}
          high={high}
          number={number}
          low={low}
          price={price}
          market={market}
        />
      )}
    </div>
  );
}

export default Envelope;