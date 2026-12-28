function PriceBadge({ price }) {
  return (
    <div className="price-badge">
      <strong>{price.toFixed(2)}</strong>
      <small>10 min delayed</small>
    </div>
  );
}

export default PriceBadge;