// Core helpers: content index, storage, spaced repetition, speech, answer comparison.
import { TOPICS, topicById } from "../data/topics.js";
import { SENTENCES } from "../data/sentences.js";
import { WORDS } from "../data/words.js";
import { GRAMMAR_1 } from "../data/grammar1.js";
import { GRAMMAR_2 } from "../data/grammar2.js";
import { VOCAB } from "../data/vocab.js";
import { EXAMS } from "../data/exams/index.js";

export { TOPICS, topicById };
export const GRAMMAR = [...GRAMMAR_1, ...GRAMMAR_2];
export const grammarById = Object.fromEntries(GRAMMAR.map((g) => [g.id, g]));

// ---------- ids ----------
export function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

// ---------- content index ----------
// Item: { id, kind: "s" | "w" | "g" | "v" (exam vocabulary), de, en, topic, grammar: [], plural? }
export const ITEMS = [];
for (const [topic, list] of Object.entries(SENTENCES)) {
  for (const [de, en, grammar] of list) {
    ITEMS.push({ id: `s-${hash(de)}`, kind: "s", de, en, topic, grammar });
  }
}
for (const [topic, list] of Object.entries(WORDS)) {
  for (const [art, noun, pl, en] of list) {
    const de = `${art} ${noun}`;
    const plural = pl === null ? "nur Plural" : pl === "" ? "kein Plural" : `die ${pl}`;
    ITEMS.push({ id: `w-${hash(de + topic)}`, kind: "w", de, en, topic, grammar: [], plural });
  }
}
for (const [topic, { words, sentences = [] }] of Object.entries(VOCAB)) {
  for (const [de, en, pl] of words) {
    const plural = pl === undefined ? undefined : pl === null ? "nur Plural" : pl === "" ? "kein Plural" : `die ${pl}`;
    ITEMS.push({ id: `w-${hash(de + topic)}`, kind: "w", de, en, topic, grammar: [], plural });
  }
  for (const [de, en, grammar] of sentences) ITEMS.push({ id: `s-${hash(de)}`, kind: "s", de, en, topic, grammar });
}
for (const g of GRAMMAR) {
  for (const [de, en] of g.examples) {
    ITEMS.push({ id: `g-${hash(de)}`, kind: "g", de, en, topic: null, grammar: [g.id] });
  }
}
const seenVocab = new Set();
for (const exam of EXAMS) {
  for (const part of Object.values(exam)) {
    for (const [de, en] of part?.vocab || []) {
      const id = `v-${hash(de)}`;
      if (seenVocab.has(id)) continue;
      seenVocab.add(id);
      ITEMS.push({ id, kind: "v", de, en, topic: null, grammar: [] });
    }
  }
}
export const itemById = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

export function itemsFor({ topics = [], grammar = [], kinds = ["s"] } = {}) {
  return ITEMS.filter(
    (i) =>
      kinds.includes(i.kind) &&
      (topics.length === 0 || topics.includes(i.topic)) &&
      (grammar.length === 0 || i.grammar.some((g) => grammar.includes(g)))
  );
}

// ---------- storage ----------
const KEY = "b1-lernen-v1";
const DEFAULTS = {
  saved: {}, // id -> timestamp
  srs: {}, // id -> { box, due, right, wrong, last }
  activity: {}, // "YYYY-MM-DD" -> number of cards rated
  quiz: {}, // lessonId -> best score (0..1)
  mock: {}, // mock test id -> { best, last, date } (points out of 30)
  settings: {
    showEn: true,
    hideDe: false,
    theme: "auto",
    rate: 0.9,
    voice: "",
    goal: 20,
    autoplay: true,
    direction: "en-de",
    answer: "think",
  },
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const data = JSON.parse(raw);
    return { ...structuredClone(DEFAULTS), ...data, settings: { ...DEFAULTS.settings, ...(data.settings || {}) } };
  } catch {
    return structuredClone(DEFAULTS);
  }
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or blocked – app keeps working for this session */
  }
}

// Writing drafts and exam results live in their own keys; a backup contains all of them.
const EXTRA_KEYS = { schreiben: "b1-schreiben-v1", pruefungen: "b1-exam-v1" };

export function exportData() {
  const extra = {};
  for (const [name, key] of Object.entries(EXTRA_KEYS)) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) extra[name] = JSON.parse(raw);
    } catch {
      /* skip unreadable data */
    }
  }
  return JSON.stringify({ app: "b1-lernen", version: 2, exported: new Date().toISOString(), ...state, ...extra }, null, 2);
}

export function importData(text) {
  const data = JSON.parse(text);
  if (data?.app !== "b1-lernen") throw new Error("Diese Datei ist kein Backup dieser App.");
  for (const k of ["saved", "srs", "activity", "quiz", "mock"]) state[k] = data[k] || {};
  state.settings = { ...DEFAULTS.settings, ...(data.settings || {}) };
  save();
  for (const [name, key] of Object.entries(EXTRA_KEYS)) if (data[name]) localStorage.setItem(key, JSON.stringify(data[name]));
}

export function resetProgress() {
  state.saved = {};
  state.srs = {};
  state.activity = {};
  state.quiz = {};
  state.mock = {};
  save();
  for (const key of Object.values(EXTRA_KEYS)) localStorage.removeItem(key);
}

export function toggleSaved(id) {
  if (state.saved[id]) delete state.saved[id];
  else state.saved[id] = Date.now();
  save();
  return !!state.saved[id];
}

// ---------- dates ----------
export function today(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function streak() {
  let n = 0;
  // today counts if already practised; otherwise start from yesterday
  let offset = state.activity[today()] ? 0 : -1;
  while (state.activity[today(offset)]) {
    n++;
    offset--;
  }
  return n;
}

// ---------- spaced repetition (Leitner boxes) ----------
export const INTERVALS = [0, 1, 3, 7, 14, 30]; // days per box
export const LEARNED_BOX = 3; // box >= 3 counts as "gelernt"

export function rate(id, grade) {
  const card = state.srs[id] || { box: 0, right: 0, wrong: 0 };
  if (grade === "good") {
    card.box = Math.min(card.box + 1, INTERVALS.length - 1);
    card.right++;
  } else if (grade === "ok") {
    card.box = Math.max(card.box, 1);
    card.right++;
  } else {
    card.box = 0;
    card.wrong++;
  }
  card.due = today(INTERVALS[card.box]);
  card.last = today();
  state.srs[id] = card;
  state.activity[today()] = (state.activity[today()] || 0) + 1;
  save();
}

export function isDue(id) {
  const c = state.srs[id];
  return !!c && c.due <= today();
}

export function dueItems() {
  return Object.keys(state.srs)
    .filter((id) => itemById[id] && isDue(id))
    .map((id) => itemById[id]);
}

export function statsFor(items) {
  let learned = 0;
  let seen = 0;
  for (const i of items) {
    const c = state.srs[i.id];
    if (c) {
      seen++;
      if (c.box >= LEARNED_BOX) learned++;
    }
  }
  return { total: items.length, seen, learned };
}

// ---------- speech ----------
let voices = [];
function refreshVoices() {
  if (!("speechSynthesis" in window)) return;
  voices = speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith("de"));
}
if ("speechSynthesis" in window) {
  refreshVoices();
  speechSynthesis.addEventListener?.("voiceschanged", refreshVoices);
}
export const canSpeak = () => "speechSynthesis" in window;
export const germanVoices = () => voices;

export function speak(text) {
  if (!canSpeak()) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "de-DE";
  u.rate = state.settings.rate;
  const v = voices.find((x) => x.voiceURI === state.settings.voice) || voices[0];
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}

// ---------- answer comparison ----------
export function normalize(s) {
  return s
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/[„“"'’‚‘.,!?;:()–—-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const looseUmlaut = (s) => s.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue");

// Word-level diff with LCS. Returns target words marked ok/missing, extra typed words, and a score 0..1.
export function compare(typed, target) {
  const tWords = target.split(/\s+/).filter(Boolean);
  const tNorm = tWords.map((w) => looseUmlaut(normalize(w)));
  const aNorm = looseUmlaut(normalize(typed)).split(" ").filter(Boolean);
  const n = tNorm.length;
  const m = aNorm.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i][j] = tNorm[i] && tNorm[i] === aNorm[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const marks = [];
  const extra = [];
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && tNorm[i] && tNorm[i] === aNorm[j]) {
      marks.push({ w: tWords[i], ok: true });
      i++;
      j++;
    } else if (j < m && (i >= n || dp[i][j + 1] >= dp[i + 1][j])) {
      extra.push(aNorm[j]);
      j++;
    } else {
      // punctuation-only tokens (e.g. "–") count as ok
      marks.push({ w: tWords[i], ok: !tNorm[i] });
      i++;
    }
  }
  const real = tNorm.filter(Boolean).length || 1;
  const hits = marks.filter((x, k) => x.ok && tNorm[k]).length;
  const score = Math.max(0, (hits - extra.length * 0.5) / real);
  const exact = looseUmlaut(normalize(typed)) === looseUmlaut(normalize(target));
  return { marks, extra, score: exact ? 1 : Math.min(score, 0.99), exact };
}

// First-letter hint: "Ich habe …" → "I__ h___ …"
export function hint(de) {
  return de
    .split(" ")
    .map((w) => w.replace(/^([^\p{L}]*)(\p{L})(\p{L}*)/u, (_, pre, first, rest) => pre + first + "_".repeat(rest.length)))
    .join(" ");
}

// ---------- misc ----------
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
