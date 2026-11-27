// Arabic UI with Latin digits (consistent with tracking ids, prices, phone numbers)
const LOCALE = "ar-SA-u-nu-latn-ca-gregory";

export const formatNumber = (n) =>
  new Intl.NumberFormat(LOCALE).format(Number.isFinite(n) ? n : 0);

export const formatSAR = (n) =>
  new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: "SAR",
    currencyDisplay: "code",
    maximumFractionDigits: 2,
  })
    .format(Number.isFinite(n) ? n : 0)
    .replace(/ /g, " ");

export const formatDate = (iso, opts = { day: "numeric", month: "short", year: "numeric" }) => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat(LOCALE, opts).format(d);
};

export const formatRelative = (iso, now = Date.now()) => {
  const diff = new Date(iso).getTime() - now;
  if (Number.isNaN(diff)) return "";
  const rtf = new Intl.RelativeTimeFormat("ar", { numeric: "auto" });
  const mins = Math.round(diff / 60000);
  if (Math.abs(mins) < 60) return rtf.format(mins, "minute");
  const hrs = Math.round(mins / 60);
  if (Math.abs(hrs) < 24) return rtf.format(hrs, "hour");
  return rtf.format(Math.round(hrs / 24), "day");
};
