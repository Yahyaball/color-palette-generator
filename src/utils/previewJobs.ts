import { getContrast } from "accessible-colors";

export const luminance = (hex: string): number => {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};

export const rgbRange = (hex: string): number => {
  const h = hex.replace("#", "");
  const v = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return Math.max(...v) - Math.min(...v);
};

export function assignJobs(
  colors: string[],
  dark: boolean,
): { jobOf: number[]; roles: string[] } {
  const order = [0, 1, 2, 3, 4].sort(
    (a, b) => luminance(colors[b]) - luminance(colors[a]),
  );

  const page = dark ? order[4] : order[0];
  const text = dark ? order[0] : order[4];
  const mid = dark ? [order[3], order[2], order[1]] : order.slice(1, 4);

  const [m1, m2, m3] = mid;
  const cards = m1;
  const buttons = rgbRange(colors[m2]) >= rgbRange(colors[m3]) ? m2 : m3;
  const footer = buttons === m2 ? m3 : m2;

  const jobOf: number[] = [];
  jobOf[page] = 0;
  jobOf[cards] = 1;
  jobOf[buttons] = 2;
  jobOf[footer] = 3;
  jobOf[text] = 4;

  const names = ["Page", "Cards", "Buttons", "Footer", "Text"];
  const roles = jobOf.map((job) => names[job]);
  console.log(order, page, text, mid, buttons, footer);
  return { jobOf, roles };
}

export const inkFor = (fill: string, pageColor: string, textColor: string) => {
  const pageRatio = getContrast("#" + fill, "#" + pageColor) ?? 0;
  const textRatio = getContrast("#" + fill, "#" + textColor) ?? 0;
  const bestRatio = Math.max(pageRatio, textRatio);

  if (bestRatio >= 4.5) return pageRatio >= textRatio ? pageColor : textColor;

  const black = getContrast("#" + fill, "#000000") ?? 0;
  const white = getContrast("#" + fill, "#ffffff") ?? 0;
  return black >= white ? "000000" : "ffffff";
};
