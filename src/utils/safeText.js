export const safeText = (val) => {
  return String(val)
    .replace(/</g, "")
    .replace(/>/g, "")
    .replace(/"/g, "")
    .replace(/'/g, "")
    .slice(0, 40);
};
