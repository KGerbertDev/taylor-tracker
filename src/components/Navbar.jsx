import MarketTabs from "./MarketTabs.jsx";

function Navbar({ market, setMarket }) {
  return (
    <header className="navbar">
      <h1>Taylor Tracker</h1>
      <MarketTabs market={market} setMarket={setMarket} />
    </header>
  );
}

export default Navbar;