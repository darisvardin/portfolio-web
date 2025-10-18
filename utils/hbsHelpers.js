import hbs from "hbs";

export function registerHelpers() {
  hbs.registerHelper("eq", function (a, b) {
    return a === b;
  });

  hbs.registerHelper("splitLines", function (text) {
    if (!text) return [];
    return text.split("\n");
  });

  hbs.registerHelper("split", function (str, delimiter) {
    if (!str) return [];
    return str.split(delimiter);
  });

  hbs.registerHelper("trim", function (str) {
    return str ? str.trim() : "";
  });

  hbs.registerHelper("formatDateRange", function (startDate, endDate) {
    if (!startDate) return "";
    const sd = new Date(startDate);
    const start = sd.toLocaleString("id-ID", { month: "short", year: "numeric" });
    if (!endDate) return `${start} - Sekarang`;
    const ed = new Date(endDate);
    const end = ed.toLocaleString("id-ID", { month: "short", year: "numeric" });
    return `${start} - ${end}`;
  });
}