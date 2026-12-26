export type SvgPic = "pomegranate" | "guava" | "sugarcane" | "plough" | "lotus" | "elbow" | "knee" | "incense" | "inside" | "flour" | "floor" | "mirror" | "tamarind" | "idli" | "froth" | "waterfall";
export type Pic = { emoji?: string; svg?: SvgPic; color?: string };
export type ChartCard = { text: string; note?: string; big?: string; pic?: Pic };
export type ChartSection = { title?: string; cards: ChartCard[] };
export type Chart =
  | { kind: "cards"; sections: ChartSection[] }
  // one consonant in the center circle with the vowel combinations in orbit circles.
  // the vowel "x" comes before the consonant (x+k = xk), all other vowels after it (k+a = ka, k+xu = kxu)
  | { kind: "barakhadi"; groups: { title: string; consonants: string[] }[]; vowels: string[]; caption?: string }
  // class 9 chemistry: anions, cations and a table of their compounds (data + rules in lib/ions.ts)
  | { kind: "ions" };
