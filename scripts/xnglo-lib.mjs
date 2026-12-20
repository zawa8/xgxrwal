// hindi (unicode) -> xnglotr (xi38) -> e23 spelling.  e23 = x a e i u o h c g w b d f k l m n p r s t y z
import { createRequire } from "node:module";
const { hsciistr } = createRequire(import.meta.url)("@hscii/xnglotr");

export const E23 = new Set("xaeiuohcgwbdfklmnprstyz");

export async function xi38(text) {
  const h = new hsciistr("uL", "xi38");
  h.set_input(text);
  await h.duztr();
  return h.output.xi38;
}

// small fixes before xnglotr (xnglotr merges these sounds or writes them in a way e23 cannot)
export const prepare = (s) =>
  s
    .normalize("NFC")
    .replace(/क्ष/g, "ksh") // ksh (xnglotr writes only s)
    .replace(/ष/g, "श") // sh (like "wisheshn")
    .replace(/ऐ|ै/g, "ai")
    .replace(/औ/g, "ou")
    .replace(/ः/g, "h") // visarga
    .replace(/[ंँ](?=[\s.,;:!?()\-।]|$)/g, "n"); // nasal at the end of a word (hain, main, kitaben) - xnglotr drops it

// xi38 (38 letters) -> e23 (23 letters)
export const reduce = (s) =>
  s
    .toLowerCase() // T D R N ... -> t d r n
    .replace(/aa/g, "a")
    .replace(/v/g, "h") // xnglotr writes ह as v; the owner wants h for the H sound
    .replace(/q/g, "k")
    .replace(/j/g, "z");

export const toE23 = async (hindi) => reduce(await xi38(prepare(hindi)));
export const notE23 = (s) => [...new Set([...s].filter((c) => /[a-z]/i.test(c) && !E23.has(c)))];
