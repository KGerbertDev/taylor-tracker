function NumberBox({ title, number }) {
  return (
    <div className="number-box">
      <h4>{title}</h4>
      <p>{number.toFixed(2)}</p>
    </div>
  );
}

export default NumberBox;