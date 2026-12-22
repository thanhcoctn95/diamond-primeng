/**
 * Format Date to ISO-8601 UTC string for API communication.
 * Always sends UTC (Z suffix) so backend Instant parsing is unambiguous.
 */
export function formatDateForApi(date: Date): string {
  return date.toISOString();
}

/**
 * Format Date to LocalDate format (YYYY-MM-DD) in browser local timezone.
 * Used for backend endpoints that accept LocalDate via @DateTimeFormat(ISO.DATE).
 */
export function formatLocalDateForApi(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export const DISPLAY_DATE_TIME_FORMAT = "dd/MM/yyyy HH:mm";
export const DISPLAY_DATE_TIME_SECONDS_FORMAT = "dd/MM/yyyy HH:mm:ss";

export function formatDisplayDateTime(value: Date | string | number | null | undefined): string {
  if (value === null || value === undefined || value === "") return "-";

  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}`;
}

export function getDefaultFromDate(): Date {
  const today = new Date();
  today.setDate(today.getDate() - 7);
  today.setHours(0, 0, 0, 0);
  return today;
}

export function getDefaultToDate(): Date {
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return today;
}

/**
 * Format Date as start of day (00:00:00 local time) converted to UTC ISO string.
 */
export function formatStartDateForApi(date: Date): string {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

/**
 * Format Date as end of day (23:59:59.999 local time) converted to UTC ISO string.
 */
export function formatEndDateForApi(date: Date): string {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d.toISOString();
}
