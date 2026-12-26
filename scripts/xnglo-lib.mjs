// hindi (unicode) -> xnglotr (xi38) -> e23 spelling.  e23 = x a e i u o h c g w b d f k l m n p r s t y z
import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
const { hsciistr } = createRequire(import.meta.url)("@hscii/xnglotr");

export const E23 = new Set("xaeiuohcgwbdfklmnprstyz");

export async function xi38(text) {
  const h = new hsciistr("uL", "xi38");
  h.set_input(text);
  await h.duztr();
  return h.output.xi38;
}

// words the owner wants in a more common form, e.g. वायु -> air ("air is more common than wayu").
// content/glossary.json = { "hindi word": "e23 spelling" }; whole words only.
const GLOSSARY = existsSync("content/glossary.json") ? JSON.parse(readFileSync("content/glossary.json", "utf8")) : {};
const DEV = "\\u0900-\\u097F";
const applyGlossary = (s) =>
  Object.entries(GLOSSARY).reduce(
    (t, [hi, en]) => t.replace(new RegExp(`(?<![${DEV}])${hi}(?![${DEV}])`, "g"), en),
    s
  );

// small fixes before xnglotr (xnglotr merges these sounds or writes them in a way e23 cannot)
export const prepare = (s) =>
  applyGlossary(s.normalize("NFC"))
    .replace(/क्ष/g, "ksh") // ksh (xnglotr writes only s)
    .replace(/ष/g, "श") // sh (like "wisheshn")
    .replace(/ऐ|ै/g, "ye") // owner: ye = ai ("kyese" = कैसे)
    .replace(/औ|ौ/g, "xu") // owner: xu = au ("kxua" = कौआ)
    .replace(/ः/g, "h") // visarga
    .replace(/[ंँ](?=[\s.,;:!?()\-।]|$)/g, "n"); // nasal at the end of a word (hain, main, kitaben) - xnglotr drops it

// xi38 (38 letters) -> xh23 (owner's rules, 2026-12-22):
//  letters x a e i u o h c g w b d f k l m n p r s t y z (+ j q v only in minimum use). त थ द ध ह = t th d dh h (j/q only rarely).
//  v is never at the start of a word; only after a hard consonant (k g c z t d p b s j q) v is used for the sound ह (bvut, kvte, kvani)
//  because "bh" / "kh" would read as भ / ख. everywhere else ह = h.
export const HARD = "kgcztdpbsjq";
export const reduce = (s) =>
  s
    .toLowerCase() // T D R N ... -> t d r n
    .replace(/aa/g, "a")
    .replace(new RegExp(`(?<=[${HARD}])v`, "g"), "\u0001") // ह after a hard consonant: keep v
    .replace(/v/g, "h") // xnglotr writes ह as v; anywhere else it is h
    .replace(/\u0001/g, "v");

export const toE23 = async (hindi) => reduce(await xi38(prepare(hindi)));
// letters that break the owner's xh23 rules: j q are allowed (minimum use), v only after a hard consonant
export const notE23 = (s) => {
  const bad = new Set();
  [...s].forEach((c, i) => {
    const l = c.toLowerCase();
    if (!/[a-z]/.test(l) || E23.has(l) || l === "j" || l === "q") return;
    if (l === "v" && i > 0 && HARD.includes(s[i - 1].toLowerCase())) return;
    bad.add(c);
  });
  return [...bad];
};
