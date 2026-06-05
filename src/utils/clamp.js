export const clamp = (val, min, max) => {
  const n = parseInt(val, 10);
  if (isNaN(n)) return min;
  return Math.min(Math.max(n, min), max);
};
