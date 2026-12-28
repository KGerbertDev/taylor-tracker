export const TICKS = {
  ES: { size: 0.25, value: 12.5 },
  NQ: { size: 0.25, value: 5 },
  YM: { size: 1, value: 5 },
};

export function countTicks(level, price, size) {
  return Math.round(level / size) - Math.round(price / size);
}