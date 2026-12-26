// links of a chapter: youtube widios, albums (pinterest ...), other pages. shown as buttons in the lesson tab.
// key = "<subject>/<chapter>" (same as the lesson file), e.g.
//   "xnglohindi/sngya": [{ kind: "widio", url: "https://youtube.com/..." }, { kind: "album", url: "https://pinterest.com/..." }],
export type ChapterLink = { kind: "widio" | "album" | "link"; url: string; title?: string };

export const links: Record<string, ChapterLink[]> = {};
