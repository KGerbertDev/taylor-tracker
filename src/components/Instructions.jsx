function Instructions() {
  return (
    <details className="instructions">
      <summary>How to read these numbers</summary>

      <h3>The big idea</h3>
      <p>
        These numbers come from the last day's high, low and close. They mark
        prices where the market might turn around or take off.
      </p>

      <h3>The two boxes</h3>
      <ul>
        <li>
          <strong>Buy envelope (green):</strong> think of it as a ceiling.
          Price may bounce down off it. If price breaks through the top, it may
          keep going up.
        </li>
        <li>
          <strong>Sell envelope (red):</strong> think of it as a floor. Price
          may bounce up off it. If price breaks through the bottom, it may keep
          going down.
        </li>
      </ul>

      <h3>High, number and low</h3>
      <p>
        The number is the main price to watch. The high and low are the top and
        bottom edges of the zone around it.
      </p>

      <h3>The three days</h3>
      <ul>
        <li>
          <strong>Buy Day:</strong> watch for price to dip below yesterday's
          low, then climb back above it. That is when traders look to buy.
        </li>
        <li>
          <strong>Sell Day:</strong> watch for price to rise toward yesterday's
          high. Traders who bought on the Buy Day look to sell here.
        </li>
        <li>
          <strong>Sell Short Day:</strong> watch for price to poke above
          yesterday's high, then fall back below it. Traders look to sell
          short, which means they make money if the price drops.
        </li>
      </ul>

      <p className="reminder">
        Remember: this is a guide, not a promise. The market does not always
        follow the pattern, and trading can lose real money.
      </p>
    </details>
  );
}

export default Instructions;