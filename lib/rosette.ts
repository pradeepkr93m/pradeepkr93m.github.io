/** Banknote-style line work (guilloche): many closed curves whose radius is a sum of slow waves. */

export const seedFrom = (text: string) => {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
};

type Options = { seed: number; lines: number; inner: number; outer: number; phase?: number; steps?: number };

export function drawRosette(ctx: CanvasRenderingContext2D, cx: number, cy: number, o: Options) {
  const { seed, lines, inner, outer, phase = 0, steps = 240 } = o;
  const petals = 7 + (seed % 6);
  const waves = petals * (2 + ((seed >> 4) % 2));
  const twist = 0.9 + ((seed >> 7) % 10) / 12;
  const span = outer - inner;
  for (let i = 0; i < lines; i++) {
    const k = i / (lines - 1);
    const base = inner + span * (0.16 + 0.68 * k);
    const offset = k * Math.PI * twist;
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const a = (s / steps) * Math.PI * 2;
      const r = base + span * (0.1 * Math.sin(petals * a + offset * 2 + phase) + 0.06 * Math.cos(waves * a - offset * 3 - phase * 1.4));
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (s) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
    ctx.stroke();
  }
}
