// xnglo asc fonts (from zawa8/xfont xnglofonts/woff2/{mod}/asc/x{letter}{mod}asc.woff2)
// "mod" (38/52) is the font sub-family
export const LETTERS = ["b", "e", "g", "h", "j", "k", "m", "o", "p", "s", "t"] as const;
export const MODS = ["38", "52"] as const;

export type Letter = (typeof LETTERS)[number];
export type Mod = (typeof MODS)[number];
export type FontChoice = { letter: Letter; mod: Mod };

export const DEFAULT_FONT: FontChoice = { letter: "e", mod: "52" };
export const STORAGE_KEY = "xgxrwalschool:font";

export const fontName = (f: FontChoice) => `x${f.letter}${f.mod}asc`;
export const fontUrl = (f: FontChoice) => `/fonts/${f.mod}/asc/${fontName(f)}.woff2`;

export const FONT_FACE_CSS = MODS.flatMap((mod) => LETTERS.map((letter) => ({ letter, mod })))
  .map(
    (f) =>
      `@font-face{font-family:"${fontName(f)}";src:url("${fontUrl(f)}") format("woff2");font-display:swap;}`
  )
  .join("\n");

export function sanitizeFont(v: unknown): FontChoice {
  const o = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  const letter = (LETTERS as readonly string[]).includes(o.letter as string) ? (o.letter as Letter) : DEFAULT_FONT.letter;
  const mod = (MODS as readonly string[]).includes(o.mod as string) ? (o.mod as Mod) : DEFAULT_FONT.mod;
  return { letter, mod };
}
