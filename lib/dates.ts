const parse = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};
const now = () => {
  const d = new Date();
  return d.getFullYear() * 12 + d.getMonth();
};

/** Months from start to end, counting both the first and last month. */
export const months = (start: string, end?: string) => (end ? parse(end) : now()) - parse(start) + 1;

/** Years since a date. Whole numbers round down, because they are shown as "4+"; one decimal rounds normally, as on the CV. */
export const years = (start: string, decimals: 0 | 1 = 1) => {
  const exact = months(start) / 12;
  return decimals ? Math.round(exact * 10) / 10 : Math.floor(exact);
};

export const formatMonth = (ym?: string) =>
  ym ? new Date(`${ym}-15T12:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" }) : "Present";

export const duration = (start: string, end?: string) => {
  const m = months(start, end);
  const y = Math.floor(m / 12);
  const r = m % 12;
  return [y && `${y} ${y > 1 ? "years" : "year"}`, r && `${r} ${r > 1 ? "months" : "month"}`].filter(Boolean).join(", ");
};
