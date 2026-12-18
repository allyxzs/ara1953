// Bakery production core: trays, batches, flour and a backwards schedule
// from opening time. Estimates only — dough follows temperature, not clocks.

export interface ProductInput {
  name: string;
  demand: number;
  tray_capacity: number;
  bake_min: number;
  proof_min: number;
  flour_g_per_unit: number;
  oven_c: number;
}

export interface BakeryInput {
  products: ProductInput[];
  open_time?: string;
  oven_trays?: number;
  window_min?: number;
}

const r2 = (v: number): number => Math.round(v * 100) / 100;

function clock(openMin: number, offset: number): string {
  const t = ((openMin + offset) % 1440 + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}

export function planBakery(input: BakeryInput) {
  if (!input || !Array.isArray(input.products) || input.products.length < 1 || input.products.length > 40) {
    throw new Error("products must contain 1 to 40 entries");
  }
  const openTime = input.open_time ?? "07:00";
  const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(openTime);
  if (!m) throw new Error("open_time must be HH:MM");
  const openMin = Number(m[1]) * 60 + Number(m[2]);
  const ovenTrays = input.oven_trays ?? 8;
  const windowMin = input.window_min ?? 240;
  if (!(ovenTrays >= 1 && ovenTrays <= 100)) throw new Error("oven_trays must be between 1 and 100");
  if (!(windowMin >= 30 && windowMin <= 1440)) throw new Error("window_min must be between 30 and 1440");

  let totalUnits = 0, totalTrays = 0, totalFlourG = 0, ovenMinutes = 0;
  let earliestMix = Infinity;
  const products = input.products.map((p) => {
    if (!p || typeof p.name !== "string" || !p.name ||
        !(p.demand >= 1 && p.demand <= 100000) ||
        !(p.tray_capacity >= 1 && p.tray_capacity <= 500) ||
        !(p.bake_min >= 1 && p.bake_min <= 480) ||
        !(p.proof_min >= 0 && p.proof_min <= 1440) ||
        !(p.flour_g_per_unit >= 0 && p.flour_g_per_unit <= 5000) ||
        !(p.oven_c >= 50 && p.oven_c <= 350)) {
      throw new Error("each product needs name, demand, tray_capacity, bake_min, proof_min, flour_g_per_unit, oven_c in range");
    }
    const trays = Math.ceil(p.demand / p.tray_capacity);
    const batches = Math.ceil(trays / ovenTrays);
    const flourKg = r2(p.demand * p.flour_g_per_unit / 1000);
    const bakeTotal = batches * p.bake_min;
    const mixOffset = -(p.bake_min + p.proof_min + 20);
    earliestMix = Math.min(earliestMix, mixOffset);
    totalUnits += p.demand; totalTrays += trays;
    totalFlourG += p.demand * p.flour_g_per_unit; ovenMinutes += bakeTotal;
    return {
      name: p.name, demand: p.demand, trays, batches, flour_kg: flourKg,
      oven_c: p.oven_c, bake_min: p.bake_min, proof_min: p.proof_min,
      mix_at: clock(openMin, mixOffset),
      proof_at: clock(openMin, -(p.bake_min + p.proof_min)),
      bake_at: clock(openMin, -p.bake_min),
      ready_at: openTime,
    };
  });
  const ovenLoadPct = r2(100 * ovenMinutes / windowMin);
  const warnings: string[] = [];
  if (ovenLoadPct > 100) warnings.push("oven_overload");
  else if (ovenLoadPct > 85) warnings.push("oven_near_full");
  if (openMin + earliestMix < 180) warnings.push("very_early_start");
  warnings.push("dough_by_feel");
  return {
    open_time: openTime, oven_trays: ovenTrays, window_min: windowMin,
    products, total_units: totalUnits, total_trays: totalTrays,
    total_flour_kg: r2(totalFlourG / 1000), oven_minutes: ovenMinutes,
    oven_load_pct: ovenLoadPct, first_mix_at: clock(openMin, earliestMix),
    warnings,
  };
}

export const DEMO_INPUT: BakeryInput = {
  open_time: "07:00", oven_trays: 8, window_min: 240,
  products: [
    { name: "Pão francês", demand: 240, tray_capacity: 24, bake_min: 18, proof_min: 60, flour_g_per_unit: 32, oven_c: 220 },
    { name: "Croissant", demand: 60, tray_capacity: 12, bake_min: 16, proof_min: 120, flour_g_per_unit: 38, oven_c: 190 },
    { name: "Bolo de cenoura", demand: 12, tray_capacity: 4, bake_min: 40, proof_min: 0, flour_g_per_unit: 220, oven_c: 180 },
    { name: "Pão de queijo", demand: 180, tray_capacity: 30, bake_min: 22, proof_min: 0, flour_g_per_unit: 18, oven_c: 200 },
  ],
};

export function demo() {
  return planBakery(DEMO_INPUT);
}
