export function formatDate(value: string | Date, withYear = true): string {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("en-BD", {
    day: "numeric",
    month: "short",
    ...(withYear ? { year: "numeric" } : {}),
  }).format(date);
}

export function formatTime(value: string): string {
  const [hourRaw = "00", minute = "00"] = value.split(":");
  const hour = Number(hourRaw);
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12}:${minute} ${suffix}`;
}

export function formatMoney(value: number): string {
  return new Intl.NumberFormat("en-BD").format(value);
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function monthLabel(value: string): string {
  const [year, month] = value.split("-");
  return new Intl.DateTimeFormat("en-BD", { month: "short", year: "2-digit" }).format(
    new Date(Number(year), Number(month) - 1, 1)
  );
}
