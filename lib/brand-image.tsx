import { seedFrom } from "./rosette";

/** The rosette as an SVG string, for images drawn at build time. */
export function rosetteDataUri(seed: string, size: number, lines: number, inner: number) {
  const s = seedFrom(seed);
  const petals = 7 + (s % 6);
  const span = size / 2 - inner;
  const paths = Array.from({ length: lines }, (_, i) => {
    const k = i / (lines - 1);
    const offset = k * Math.PI * 1.2;
    const pts = Array.from({ length: 241 }, (_, n) => {
      const a = (n / 240) * Math.PI * 2;
      const r = inner + span * (0.16 + 0.68 * k) + span * (0.1 * Math.sin(petals * a + offset * 2) + 0.06 * Math.cos(petals * 2 * a - offset * 3));
      return `${(size / 2 + Math.cos(a) * r).toFixed(1)} ${(size / 2 + Math.sin(a) * r).toFixed(1)}`;
    });
    return `<path d="M${pts.join("L")}Z"/>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset=".1" stop-color="#bcabf7"/><stop offset=".5" stop-color="#f7a1b4"/><stop offset=".9" stop-color="#86e3c6"/></linearGradient></defs><g fill="none" stroke="url(#g)" stroke-width="1.4">${paths}</g></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
