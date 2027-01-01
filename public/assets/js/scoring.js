// Pure exam logic without any DOM access, so it can be tested in Node.
export const PARTS = [
  { id: "lv1", block: 0, group: "Lesen", name: "Leseverstehen, Teil 1", short: "Lesen 1", pts: 5 },
  { id: "lv2", block: 0, group: "Lesen", name: "Leseverstehen, Teil 2", short: "Lesen 2", pts: 5 },
  { id: "lv3", block: 0, group: "Lesen", name: "Leseverstehen, Teil 3", short: "Lesen 3", pts: 2.5 },
  { id: "sb1", block: 0, group: "Sprachbausteine", name: "Sprachbausteine, Teil 1", short: "Sprache 1", pts: 1.5 },
  { id: "sb2", block: 0, group: "Sprachbausteine", name: "Sprachbausteine, Teil 2", short: "Sprache 2", pts: 1.5 },
  { id: "hv1", block: 1, group: "Hören", name: "Hörverstehen, Teil 1", short: "Hören 1", pts: 5, plays: 1 },
  { id: "hv2", block: 1, group: "Hören", name: "Hörverstehen, Teil 2", short: "Hören 2", pts: 2.5, plays: 2 },
  { id: "hv3", block: 1, group: "Hören", name: "Hörverstehen, Teil 3", short: "Hören 3", pts: 5, plays: 2 },
  { id: "sa", block: 2, group: "Schreiben", name: "Schriftlicher Ausdruck", short: "Schreiben", pts: 0 },
];
export const partById = Object.fromEntries(PARTS.map((p) => [p.id, p]));

export const BLOCKS = [
  { name: "Lesen und Sprachbausteine", minutes: 90 },
  { name: "Hören", minutes: 30 },
  { name: "Schreiben", minutes: 30 },
];
export const GROUP_MAX = { Lesen: 75, Sprachbausteine: 30, Hören: 75, Schreiben: 45 };
export const WRITTEN_MAX = 225;
export const PASS = 135; // 60 %

// Right answers of one part as { item number: string }
export function keysFor(exam, pid, mock) {
  const list =
    pid === "sb1" ? mock.teil1.gaps.map((g) => [g.n, String(g.a)])
    : pid === "sb2" ? mock.teil2.gaps.map((g) => [g.n, g.a])
    : pid === "sa" ? []
    : exam[pid].items.map((i) => [i.n, typeof i.key === "boolean" ? (i.key ? "r" : "f") : String(i.key)]);
  return Object.fromEntries(list);
}

export function scorePart(exam, pid, mock, answers) {
  const keys = keysFor(exam, pid, mock);
  const total = Object.keys(keys).length;
  const right = Object.entries(keys).filter(([n, k]) => answers[n] === k).length;
  return { right, total, points: right * partById[pid].pts, max: total * partById[pid].pts };
}

// grades: three criteria, each 15 / 9 / 3 / 0
export function scoreWriting(grades = {}) {
  const g = [grades.c1, grades.c2, grades.c3];
  return { complete: g.every((x) => x !== undefined), points: g.reduce((a, x) => a + (x || 0), 0), max: 45 };
}

export function scoreExam(exam, mock, answers, grades) {
  const groups = { Lesen: 0, Sprachbausteine: 0, Hören: 0, Schreiben: 0 };
  for (const p of PARTS) if (p.id !== "sa") groups[p.group] += scorePart(exam, p.id, mock, answers).points;
  const w = scoreWriting(grades);
  groups.Schreiben = w.points;
  const total = Object.values(groups).reduce((a, b) => a + b, 0);
  return { groups, total, complete: w.complete, passed: total >= PASS };
}
