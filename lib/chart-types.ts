export type SvgPic = "pomegranate" | "guava" | "sugarcane" | "plough" | "lotus";
export type Pic = { emoji?: string; svg?: SvgPic; color?: string };
export type ChartCard = { text: string; note?: string; big?: string; pic?: Pic };
export type ChartSection = { title?: string; cards: ChartCard[] };
export type Chart =
  | { kind: "cards"; sections: ChartSection[] }
  | { kind: "barakhadi"; consonants: string[]; orbit: string[] };
