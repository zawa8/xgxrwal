// classes > subjects > chapters shown in the 3 select boxes.
// names are written in xnglo spelling, exactly as they are shown on the site.
// chapters are empty for now (they will be ported from cbse/rbse with xnglotr). `url` is optional (link to the lesson).
export type Chapter = { title: string; url?: string };
export type Subject = { title: string; chapters: Chapter[] };
export type SchoolClass = { title: string; subjects: Subject[] };

const subjects = (...titles: string[]): Subject[] => titles.map((title) => ({ title, chapters: [] }));

// nursery, lkg, ukg, class 1-4
const little = () => subjects("charts", "mxths", "poems", "ews", "xnglohindi");
// class 5-10
const middle = () => subjects("mxths", "science", "social-science");
// class 11-12
const senior = () =>
  subjects("xccountxncy", "economics", "chemistry", "physics", "biology", "mxths", "python", "ai", "computer");

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

export const curriculum: SchoolClass[] = [
  ...["nursery", "lkg", "ukg"].map((title) => ({ title, subjects: little() })),
  ...range(1, 4).map((n) => ({ title: `class ${n}`, subjects: little() })),
  ...range(5, 10).map((n) => ({ title: `class ${n}`, subjects: middle() })),
  ...range(11, 12).map((n) => ({ title: `class ${n}`, subjects: senior() })),
  // subjects of these are not decided yet
  ...["commerce", "it", "zudicial", "pharmacy", "nursing"].map((title) => ({ title, subjects: [] as Subject[] })),
];
