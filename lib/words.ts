// words shown under the wowels chart for the selected consonant (k -> kml kro kar kait ...)
import { charts } from "./charts";
import type { Pic } from "./chart-types";

export type WordItem = { text: string; note?: string; pic?: Pic };

const e = (cp: number) => String.fromCodePoint(cp);

// written by the owner (2026-12-22): "if user selected k then: kml kro kar kait kela kek kutta kulfi koxt kohni(elbow) kiy(cabi) kyese kyi kxua(krow)"
const OWNER: Record<string, WordItem[]> = {
  k: [
    { text: "kml", pic: { svg: "lotus" } },
    { text: "kro" },
    { text: "kar" },
    { text: "kait", pic: { emoji: e(0x1fa81) } },
    { text: "kela", pic: { emoji: e(0x1f34c) } },
    { text: "kek", pic: { emoji: e(0x1f370) } },
    { text: "kutta", pic: { emoji: e(0x1f415) } },
    { text: "kulfi", pic: { emoji: e(0x1f366) } },
    { text: "koxt", pic: { emoji: e(0x1f9e5) } },
    { text: "kohni", note: "elbow", pic: { svg: "elbow" } },
    { text: "kiy", note: "cabi", pic: { emoji: e(0x1f511) } },
    { text: "kyese" },
    { text: "kyi" },
    { text: "kxua", note: "krow", pic: { emoji: e(0x1f426) } },
  ],
};

const HARD = new Set(["k", "g", "c", "z", "t", "d", "p", "b", "s", "j", "q"]);

// every picture word of the charts, in the order of the charts (alphabets first)
function chartWords(): WordItem[] {
  const out: WordItem[] = [];
  for (const chart of Object.values(charts)) {
    if (chart.kind !== "cards") continue;
    for (const s of chart.sections) for (const c of s.cards) if (c.pic) out.push({ text: c.text, note: c.note, pic: c.pic });
  }
  return out;
}

export function wordsFor(sel: string): WordItem[] {
  const seen = new Set<string>();
  const res: WordItem[] = [];
  const add = (w: WordItem) => {
    if (!seen.has(w.text)) {
      seen.add(w.text);
      res.push(w);
    }
  };
  (OWNER[sel] ?? []).forEach(add);
  for (const w of chartWords()) {
    if (!w.text.startsWith(sel)) continue;
    if (HARD.has(sel) && w.text[1] === "h") continue; // sh / kh ... words belong to the soft consonants
    add(w);
  }
  return res;
}
