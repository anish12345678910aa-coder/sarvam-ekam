export const supports = ["unassisted", "rolling-walker", "quad-cane", "walking-stick", "caregiver"];
const integer = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
export function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
export function validPreferences(value) {
  return !!value && integer(value.target, 1, 5000) && supports.includes(value.support)
    && integer(value.stepLength, 10, 150) && [1, 2, 3, 5].includes(value.boutMinutes);
}
export function validSession(value) {
  if (!value || typeof value.id !== "string" || !/^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(value.id)
    || !integer(value.revision ?? 0, 0, 10000000)
    || !validDate(value.date) || !["sensor", "manual"].includes(value.source) || !supports.includes(value.support)
    || !integer(value.steps, 0, 100000) || !integer(value.seconds, 0, 86400)
    || !integer(value.stepLength, 10, 150) || !integer(value.intervalCount, 0, Math.max(0, value.steps - 1))
    || !integer(value.scuffs, 0, 1000) || !(value.effort === null || integer(value.effort, 0, 10))) return false;
  const { intervalCount: n, intervalSum: sum, intervalSquares: squares, oddSum, evenSum } = value;
  if (![sum, squares, oddSum, evenSum].every(v => typeof v === "number" && Number.isFinite(v) && v >= 0)) return false;
  if (sum > n * 3 || squares > n * 9 || Math.abs(oddSum + evenSum - sum) > 0.01) return false;
  if (n === 0 && (sum !== 0 || squares !== 0)) return false;
  if (n > 0 && (sum < n * 0.35 || squares + 0.01 < sum * sum / n)) return false;
  if (value.source === "manual" && n !== 0) return false;
  return true;
}
