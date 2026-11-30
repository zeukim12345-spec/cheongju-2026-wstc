/** Strip tags, control chars, and trim. Hard length cap. */
export function sanitizeText(raw: unknown, max = 80): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/[<>"'`]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

const NAME_OK = /^[\p{L}][\p{L} .'-]{1,48}(?: \([A-Z]{2,4}\))?$/u;

export function isValidName(name: string): boolean {
  if (name.length < 2 || name.length > 60) return false;
  if (/[<>{}$=\\]/.test(name)) return false;
  if (/\d/.test(name)) return false;
  return NAME_OK.test(name);
}

export function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  if (y < 2015 || y > 2035 || m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function isValidTime(value: string): boolean {
  if (!/^\d{2}:\d{2}$/.test(value)) return false;
  const [h, m] = value.split(":").map(Number);
  return h >= 0 && h <= 23 && m >= 0 && m <= 59;
}

export function isValidScore(value: string): value is "3-0" | "3-1" | "3-2" {
  return value === "3-0" || value === "3-1" || value === "3-2";
}

const SET_RE = /^\d{1,2}-\d{1,2}$/;

export function isValidSetScores(value: string, score: "3-0" | "3-1" | "3-2"): boolean {
  const parts = value.split(",").map((s) => s.trim()).filter(Boolean);
  const need = score === "3-0" ? 3 : score === "3-1" ? 4 : 5;
  if (parts.length !== need) return false;
  return parts.every((p) => {
    if (!SET_RE.test(p)) return false;
    const [a, b] = p.split("-").map(Number);
    if (a > 15 || b > 15) return false;
    const hi = Math.max(a, b);
    const lo = Math.min(a, b);
    if (hi < 11) return false;
    if (hi === 11) return lo <= 9;
    return hi - lo === 2 && hi <= 15;
  });
}

/** CSV formula-injection guard. Prefix dangerous cells. */
export function csvCell(value: string): string {
  const clean = sanitizeText(value, 200).replace(/"/g, '""');
  const guarded = /^[=+\-@\t\r]/.test(clean) ? `'${clean}` : clean;
  return `"${guarded}"`;
}

export function downloadCsv(filename: string, rows: string[][]): void {
  const header = rows[0]?.map(csvCell).join(",") ?? "";
  const body = rows.slice(1).map((r) => r.map(csvCell).join(",")).join("\n");
  const blob = new Blob([`\uFEFF${header}\n${body}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  a.click();
  URL.revokeObjectURL(url);
}
