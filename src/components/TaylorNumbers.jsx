import Envelope from "./Envelope.jsx";
import NumberBox from "./NumberBox.jsx";
import DayBadge from "./DayBadge.jsx";
import PriceBadge from "./PriceBadge.jsx";

function TaylorNumbers({ title, numbers, cycleDay, price, market }) {
  return (
    <section className="taylor-numbers">
         <h2>{title}</h2>
      {price && <PriceBadge price={price} />}
      {cycleDay && <DayBadge day={cycleDay} />}
      <div className="envelopes">
        <Envelope
          name="Buy"
          high={numbers.buyHigh}
          number={numbers.buyNumber}
          low={numbers.buyLow}
                    price={price}
          market={market}
        />
        <Envelope
          name="Sell"
          high={numbers.sellHigh}
          number={numbers.sellNumber}
          low={numbers.sellLow}
                    price={price}
          market={market}
        />
            </div>
      <NumberBox title="Previous Day Range" number={numbers.range} />
    </section>
  );
}

export default TaylorNumbers;