export type SvgPic = "pomegranate" | "guava" | "sugarcane" | "plough" | "lotus" | "elbow" | "knee";
export type Pic = { emoji?: string; svg?: SvgPic; color?: string };
export type ChartCard = { text: string; note?: string; big?: string; pic?: Pic };
export type ChartSection = { title?: string; cards: ChartCard[] };
export type Chart =
  | { kind: "cards"; sections: ChartSection[] }
  // one consonant in the center circle; `before` vowels come before it (x+k), `after` vowels after it (k+a)
  | { kind: "barakhadi"; consonants: string[]; before: string[]; after: string[]; caption?: string }
  // class 9 chemistry: anions, cations and a table of their compounds (data + rules in lib/ions.ts)
  | { kind: "ions" };
