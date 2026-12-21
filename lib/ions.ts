// class 9 chemistry: ions and the compounds they make (valency criss-cross rule).
// all text is lowercase e23 (like the owner's "nacl naoh cacl2 ca(oh)2").
export type Ion = { sym: string; charge: number; name: string; poly?: boolean };

export const anions: Ion[] = [
  { sym: "oh", charge: 1, name: "hydroxide", poly: true },
  { sym: "cl", charge: 1, name: "chloride" },
  { sym: "no3", charge: 1, name: "nitrate", poly: true },
  { sym: "so4", charge: 2, name: "sulphate", poly: true },
  { sym: "co3", charge: 2, name: "carbonate", poly: true },
];

export const cations: Ion[] = [
  { sym: "h", charge: 1, name: "hydrogen" },
  { sym: "na", charge: 1, name: "sodium" },
  { sym: "k", charge: 1, name: "potassium" },
  { sym: "ca", charge: 2, name: "calcium" },
  { sym: "mg", charge: 2, name: "magnesium" },
  { sym: "al", charge: 3, name: "aluminium" },
];

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

const ACIDS: Record<string, string> = {
  cl: "hydrochloric acid",
  no3: "nitric acid",
  so4: "sulphuric acid",
  co3: "carbonic acid",
};

export function compound(cat: Ion, an: Ion): { formula: string; name: string } {
  if (cat.sym === "h" && an.sym === "oh") return { formula: "h2o", name: "water" };
  const g = gcd(cat.charge, an.charge);
  const nCat = an.charge / g;
  const nAn = cat.charge / g;
  const formula =
    cat.sym + (nCat > 1 ? String(nCat) : "") + (an.poly && nAn > 1 ? `(${an.sym})` : an.sym) + (nAn > 1 ? String(nAn) : "");
  const name = cat.sym === "h" ? ACIDS[an.sym] : `${cat.name} ${an.name}`;
  return { formula, name };
}
