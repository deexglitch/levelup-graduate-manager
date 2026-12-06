/** The current calendar year, e.g. for the "Level Up {year}" page headings. */
export const getCurrentYear = () => new Date().getFullYear();

/** Formats an ISO date or date-time as MM.DD.YYYY, matching the designs. Returns null if empty. */
export function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${mm}.${dd}.${date.getFullYear()}`;
}

/** Today as YYYY-MM-DD in local time, used as the max for the date of birth input. */
export function todayIso() {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${mm}-${dd}`;
}
