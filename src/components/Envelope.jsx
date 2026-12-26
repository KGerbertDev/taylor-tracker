import NumberBox from "./NumberBox.jsx";

function Envelope({ name, high, number, low }) {
  return (
    <div className={`envelope ${name.toLowerCase()}-box`}>
      <h3>{name} envelope</h3>
      <NumberBox title={`${name} high`} number={high} />
      <NumberBox title={`${name} number`} number={number} />
      <NumberBox title={`${name} low`} number={low} />
    </div>
  );
}

export default Envelope;