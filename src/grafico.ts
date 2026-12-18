// Deterministic SVG chart: trays per product in the demo plan.
import { demo } from "./core.ts";

export function graficoSvg(): string {
  const r = demo();
  const top = Math.max(...r.products.map((p) => p.trays), 1);
  const rows = r.products.map((p, i) => {
    const y = 84 + i * 52;
    const bw = Math.round(400 * p.trays / top * 10) / 10;
    return `<text x="36" y="${y + 22}" fill="#c6d2e4" font-size="16">${p.name}</text>` +
      `<rect x="200" y="${y}" width="${bw}" height="30" rx="8" fill="#f472b6"/>` +
      `<text x="${208 + bw}" y="${y + 22}" fill="#e8edf5" font-size="16" font-weight="700">${p.trays}</text>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 340" role="img" aria-label="trays per product">\n` +
    `<rect width="760" height="340" rx="18" fill="#0b0f17"/>\n` +
    `<text x="36" y="44" fill="#e8edf5" font-size="22" font-weight="800">ara1953 · trays per product (demo)</text>\n` +
    rows + "\n</svg>\n";
}
