import test from "node:test";
import assert from "node:assert/strict";
import { EXAMS } from "../../public/assets/data/exams/index.js";
import { mockById } from "../../public/assets/data/mocktests.js";
import { PARTS, keysFor, scoreExam, GROUP_MAX } from "../../public/assets/js/scoring.js";

const exam = EXAMS[0];
const mock = mockById[exam.sb.mock];
const perfect = Object.assign({}, ...PARTS.map((p) => keysFor(exam, p.id, mock)));

test("a perfect exam gives 225 points", () => {
  const r = scoreExam(exam, mock, perfect, { c1: 15, c2: 15, c3: 15 });
  assert.deepEqual(r.groups, GROUP_MAX);
  assert.equal(r.total, 225);
  assert.ok(r.passed && r.complete);
});
test("an empty exam gives 0 points and is not complete", () => {
  const r = scoreExam(exam, mock, {}, {});
  assert.equal(r.total, 0);
  assert.ok(!r.passed && !r.complete);
});
test("the pass line is exactly 135", () => {
  const reading = Object.assign({}, ...["lv1", "lv2", "lv3", "sb1", "sb2"].map((p) => keysFor(exam, p, mock))); // 105
  assert.equal(scoreExam(exam, mock, reading, { c1: 15, c2: 15, c3: 0 }).total, 135);
  assert.ok(scoreExam(exam, mock, reading, { c1: 15, c2: 15, c3: 0 }).passed);
  assert.ok(!scoreExam(exam, mock, reading, { c1: 15, c2: 9, c3: 3 }).passed);
});
test("60 items, numbered 1 to 60", () => {
  assert.deepEqual(Object.keys(perfect).map(Number).sort((a, b) => a - b), Array.from({ length: 60 }, (_, i) => i + 1));
});
