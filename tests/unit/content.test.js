// Checks every exam and test for mistakes that would confuse a learner.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { EXAMS } from "../../public/assets/data/exams/index.js";
import { MOCKTESTS, mockById } from "../../public/assets/data/mocktests.js";
import { WRITING } from "../../public/assets/data/writing.js";
import { GRAMMAR_1 } from "../../public/assets/data/grammar1.js";
import { GRAMMAR_2 } from "../../public/assets/data/grammar2.js";
import { SENTENCES } from "../../public/assets/data/sentences.js";
import { WORDS } from "../../public/assets/data/words.js";
import { VOCAB } from "../../public/assets/data/vocab.js";
import { topicById } from "../../public/assets/data/topics.js";

const lessons = new Set([...GRAMMAR_1, ...GRAMMAR_2].map((g) => g.id));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const numbers = (items) => items.map((i) => i.n);

for (const e of EXAMS) {
  test(`${e.id}: numbering follows the telc format`, () => {
    assert.deepEqual(numbers(e.lv1.items), range(1, 5));
    assert.deepEqual(numbers(e.lv2.items), range(6, 10));
    assert.deepEqual(numbers(e.lv3.items), range(11, 20));
    assert.deepEqual(numbers(e.hv1.items), range(41, 45));
    assert.deepEqual(numbers(e.hv2.items), range(46, 55));
    assert.deepEqual(numbers(e.hv3.items), range(56, 60));
    assert.equal(Object.keys(e.lv1.headings).length, 10);
    assert.equal(Object.keys(e.lv3.ads).length, 12);
  });
  test(`${e.id}: keys are valid and used once`, () => {
    const k1 = e.lv1.items.map((i) => i.key);
    assert.equal(new Set(k1).size, 5);
    k1.forEach((k) => assert.ok(e.lv1.headings[k]));
    e.lv2.items.forEach((i) => { assert.equal(i.o.length, 3); assert.ok(i.o[i.key]); });
    const ads = e.lv3.items.map((i) => i.key).filter((k) => k !== "x");
    assert.equal(new Set(ads).size, ads.length);
    ads.forEach((k) => assert.ok(e.lv3.ads[k]));
    for (const p of ["hv1", "hv2", "hv3"]) e[p].items.forEach((i) => assert.equal(typeof i.key, "boolean"));
  });
  test(`${e.id}: every item has translation and explanation`, () => {
    for (const p of ["lv1", "lv2", "lv3", "hv1", "hv2", "hv3"]) {
      for (const i of e[p].items) {
        assert.ok(i.why, `${p} ${i.n} why`);
        assert.ok(i.en || i.qen, `${p} ${i.n} translation`);
      }
      const scripts = [e[p].script, ...e[p].items.map((i) => i.script)].filter(Boolean).flat();
      scripts.forEach((l) => { assert.equal(l.length, 3); assert.match(l[0], /^[fm][12]$/); });
      if (p.startsWith("hv")) assert.ok(scripts.length);
    }
  });
  test(`${e.id}: grammar links and vocabulary`, () => {
    for (const p of ["lv1", "lv2", "lv3", "sb", "hv1", "hv2", "hv3"]) {
      e[p].grammar.forEach(([id]) => assert.ok(lessons.has(id), id));
      assert.ok(e[p].vocab.length >= 5);
    }
  });
  test(`${e.id}: Sprachbausteine translation matches the answers`, () => {
    const m = mockById[e.sb.mock];
    const inBrackets = (t) => [...t.matchAll(/\[([^\]]+)\]/g)].map((x) => x[1]).sort();
    assert.deepEqual(inBrackets(e.sb.en1), m.teil1.gaps.map((g) => g.o[g.a]).sort());
    assert.deepEqual(inBrackets(e.sb.en2), m.teil2.gaps.map((g) => g.a).sort());
    m.teil1.gaps.forEach((g) => assert.ok(e.sb.whyNot[g.n]));
  });
  test(`${e.id}: writing task exists`, () => {
    assert.equal(WRITING.find((w) => w.id === e.sa.writing)[e.sa.task].lp.length, 4);
  });
}

test("Sprachbausteine tests are consistent", () => {
  for (const m of MOCKTESTS) {
    for (const [t, from] of [[m.teil1, 21], [m.teil2, 31]]) {
      assert.deepEqual(numbers(t.gaps), range(from, from + 9), m.id);
      t.gaps.forEach((g) => assert.ok(t.text.includes(`{${g.n}}`), `${m.id} gap ${g.n}`));
      t.gaps.forEach((g) => assert.ok(!g.g || lessons.has(g.g), `${m.id} ${g.g}`));
    }
    assert.equal(new Set(m.teil2.words).size, 15, m.id);
    assert.equal(new Set(m.teil2.gaps.map((g) => g.a)).size, 10, m.id);
    m.teil2.gaps.forEach((g) => assert.ok(m.teil2.words.includes(g.a), `${m.id} ${g.a}`));
  }
});

test("sentences and words point to real topics and lessons", () => {
  for (const t of [...Object.keys(SENTENCES), ...Object.keys(WORDS)]) assert.ok(topicById[t], t);
  for (const s of Object.values(SENTENCES).flat()) s[2].forEach((g) => assert.ok(lessons.has(g), `${s[0]}: ${g}`));
});

test("vocabulary has no duplicates, and every topic has sentences", () => {
  const seen = new Set();
  const add = (k) => { assert.ok(!seen.has(k), `duplicate: ${k}`); seen.add(k); };
  for (const [t, l] of Object.entries(WORDS)) l.forEach((w) => add(`${t}: ${w[0]} ${w[1]}`));
  for (const [t, v] of Object.entries(VOCAB)) {
    assert.ok(topicById[t], t);
    v.words.forEach((w) => {
      assert.ok(w[0] && w[1]);
      add(`${t}: ${w[0]}`);
      assert.equal(/^(der|die|das) [A-ZÄÖÜ]\S*$/.test(w[0]), w.length === 3, `plural missing or wrong: ${w[0]}`);
    });
    (v.sentences || []).forEach((s) => s[2].forEach((g) => assert.ok(lessons.has(g), g)));
    assert.ok((SENTENCES[t]?.length || 0) + (v.sentences?.length || 0) >= 6, t);
  }
  [...Object.values(SENTENCES).flat(), ...Object.values(VOCAB).flatMap((v) => v.sentences || [])].forEach((s) => add(s[0]));
});

test("offline list contains every file, and every listed file exists", () => {
  const pub = new URL("../../public/", import.meta.url);
  const shell = [...readFileSync(new URL("sw.js", pub), "utf8").matchAll(/^ {2}"(\/[^"]*)"/gm)].map((m) => m[1]);
  shell.filter((p) => p !== "/").forEach((p) => assert.ok(existsSync(new URL(`.${p}`, pub)), `${p} is missing`));
  const files = readdirSync(new URL("assets/", pub), { recursive: true }).map(String).filter((f) => /\.(js|css)$/.test(f)).map((f) => `/assets/${f.replaceAll("\\", "/")}`);
  files.forEach((f) => assert.ok(shell.includes(f), `${f} is not in sw.js`));
  JSON.parse(readFileSync(new URL("manifest.webmanifest", pub))).icons.forEach((i) => assert.ok(existsSync(new URL(`.${i.src}`, pub)), i.src));
});
