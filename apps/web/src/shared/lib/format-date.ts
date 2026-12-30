const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

export function formatDate(timestamp: number): string {
  return dateFormat.format(timestamp);
}
