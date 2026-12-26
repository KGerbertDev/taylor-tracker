const MARKETS = ["ES", "NQ", "YM"];

function MarketTabs({ market, setMarket }) {
  return (
    <nav>
      {MARKETS.map((name) => (
        <button
          key={name}
          className={name === market ? "active" : ""}
          onClick={() => setMarket(name)}
        >
          {name}
        </button>
      ))}
    </nav>
  );
}

export default MarketTabs;