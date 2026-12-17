// classes > subjects > chapters shown in the 3 select boxes.
// SAMPLE DATA - replace with the real syllabus. `url` is optional (link to a video / pdf / page of the lesson).
export type Chapter = { title: string; url?: string };
export type Subject = { title: string; chapters: Chapter[] };
export type SchoolClass = { title: string; subjects: Subject[] };

const chapters = (n: number): Chapter[] =>
  Array.from({ length: n }, (_, i) => ({ title: `chapter ${i + 1}` }));

const subjects = (): Subject[] => [
  { title: "maths", chapters: chapters(3) },
  { title: "science", chapters: chapters(3) },
  { title: "social science", chapters: chapters(3) },
];

export const curriculum: SchoolClass[] = [
  { title: "class 9", subjects: subjects() },
  { title: "class 10", subjects: subjects() },
];
