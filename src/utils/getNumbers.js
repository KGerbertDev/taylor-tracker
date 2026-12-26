function getNumbers(day) {
  const average = (day.high + day.low + day.close) / 3;
  const buyNumber = 2 * average - day.low;
  const sellNumber = 2 * average - day.high;
  const deviation = Math.abs(buyNumber - day.high) / Math.sqrt(2);

  return {
    buyHigh: buyNumber + deviation,
    buyNumber: buyNumber,
    buyLow: buyNumber - deviation,
    sellHigh: sellNumber + deviation,
    sellNumber: sellNumber,
    sellLow: sellNumber - deviation,
    range: day.high - day.low,
  };
}

export default getNumbers;