// Complete mock exams: practice mode (part by part, all help open) and simulation (timed blocks).
// Routes: #/modell/<exam> · #/modell/<exam>/ueben/<part>?tab= · #/modell/<exam>/sim/<part>?tab= · #/modell/<exam>/ergebnis
import { EXAMS, examById } from "../data/exams/index.js";
import { mockById } from "../data/mocktests.js";
import { WRITING } from "../data/writing.js";
import { esc, grammarById, itemById, hash, today, state as appState, save as saveApp } from "./lib.js";
import { PARTS, partById, BLOCKS, GROUP_MAX, WRITTEN_MAX, PASS, keysFor, scorePart, scoreWriting, scoreExam } from "./scoring.js";
import { playScript, stopScript } from "./audio.js";

const KEY = "b1-exam-v1";
const TABS = [["", "Aufgabe"], ["en", "Übersetzung"], ["loesung", "Lösung"], ["grammatik", "Grammatik"], ["woerter", "Wörter"]];
const CRITERIA = [
  ["c1", "Leitpunkte: Wie viele der vier Punkte hast du klar beantwortet?", ["alle vier", "drei", "zwei", "einen oder keinen"]],
  ["c2", "Gestaltung: Datum, Anrede, Einleitung, Schluss, Gruß, passende Konnektoren", ["alles da", "kleine Lücken", "vieles fehlt", "fast nichts da"]],
  ["c3", "Richtigkeit: Verbposition, Endungen, Rechtschreibung", ["kaum Fehler", "einige Fehler, gut verständlich", "viele Fehler, schwer verständlich", "nicht verständlich"]],
];
const GRADES = [15, 9, 3, 0];

let ui; // { header, icon, itemRow, toast, go }
export function initExam(helpers) { ui = helpers; }

// ---------- storage ----------
let store = { practice: {}, sim: {}, results: {} };
try { store = { ...store, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { /* start fresh */ }
function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* blocked storage: works for this session */ } }

let ctx = null; // { exam, mock, mode, pid, a } of the screen that is open
let ticker;

const pts = (n) => String(n).replace(".", ",");
const mockOf = (exam) => mockById[exam.sb.mock];
const writingOf = (exam) => WRITING.find((w) => w.id === exam.sa.writing)[exam.sa.task];
const practiceOf = (id) => (store.practice[id] ??= { answers: {}, checked: {}, text: "", grades: {} });
const isOpen = () => ctx.mode === "ueben" ? !!ctx.a.checked[ctx.pid] : !!ctx.a.done; // results visible?
const url = (pid, tab = "", mode = ctx.mode, id = ctx.exam.id) => `#/modell/${id}/${mode}/${pid}${tab ? `?tab=${tab}` : ""}`;

// ---------- entry ----------
export function viewModell([, id, mode, pid], params) {
  clearInterval(ticker);
  const exam = examById[id];
  ctx = null;
  if (!exam) return `<section class="page">${ui.header("Prüfung nicht gefunden", "#/pruefung")}</section>`;
  if (mode === "ueben" && partById[pid]) {
    ctx = { exam, mock: mockOf(exam), mode, pid, a: practiceOf(id) };
    return viewPart(params.tab || "");
  }
  const sim = store.sim[id];
  if (mode === "sim" && sim) {
    ctx = { exam, mock: mockOf(exam), mode, pid, a: sim };
    if (!sim.done) {
      if (Date.now() >= sim.deadline) nextBlock(false);
      if (sim.done) return viewResult(exam);
      if (partById[pid]?.block !== sim.block) ctx.pid = PARTS.find((p) => p.block === sim.block).id;
      return viewPart("");
    }
    if (partById[pid]) return viewPart(params.tab || "");
  }
  if (mode === "ergebnis" && sim?.done) return viewResult(exam);
  return viewIntro(exam);
}

export function afterModell() {
  if (ctx?.mode === "sim" && !ctx.a.done) {
    tick();
    ticker = setInterval(tick, 1000);
  }
  refreshUsed();
  const nav = document.querySelector(".ex-parts");
  const on = nav?.querySelector(".on");
  if (on) nav.scrollLeft = on.offsetLeft - nav.offsetLeft - 16;
}
export function leaveModell() {
  clearInterval(ticker);
  stopScript();
  ctx = null;
}

export function examList() {
  return EXAMS.map((e) => {
    const last = (store.results[e.id] || []).at(-1);
    const running = store.sim[e.id] && !store.sim[e.id].done;
    return `<li><a href="#/modell/${e.id}"><span class="tile-ic" aria-hidden="true">🎓</span>
      <span class="tl-main"><span class="tile-t">${esc(e.title)}</span><span class="tile-s">${running ? "Prüfung läuft" : esc(e.topics)}</span></span>
      ${last ? `<span class="score ${last.total >= PASS ? "full" : ""}">${pts(last.total)} / ${WRITTEN_MAX}</span>` : ""}</a></li>`;
  }).join("");
}

// ---------- start page of an exam ----------
function viewIntro(exam) {
  const sim = store.sim[exam.id];
  const running = sim && !sim.done;
  const p = practiceOf(exam.id);
  const mock = mockOf(exam);
  const groups = [...new Set(PARTS.map((x) => x.group))];
  return `<section class="page ex">
    ${ui.header(exam.title, "#/pruefung", esc(exam.topics))}
    <div class="today card-paper">
      <div class="today-main">
        <p class="big">Prüfung simulieren</p>
        <p class="muted">${BLOCKS.map((b) => `${b.name} ${b.minutes} Min.`).join(" · ")} Ohne Hilfe, mit Uhr und Punkten.</p>
      </div>
      ${running ? `<a class="btn primary" href="${url("", "", "sim", exam.id)}">Weitermachen</a>` : `<button class="btn primary" data-ex="start" data-id="${exam.id}">Prüfung starten</button>`}
      ${sim?.done ? `<a class="btn ghost" href="#/modell/${exam.id}/ergebnis">Letztes Ergebnis</a>` : ""}
    </div>
    <h2>Teil für Teil üben</h2>
    <p class="muted">Mit Übersetzung, Lösung, Grammatik und Wörtern. Ohne Zeitdruck.</p>
    ${groups.map((g) => `<h3>${g}</h3><ul class="topic-list">${PARTS.filter((x) => x.group === g).map((x) => {
      const s = x.id !== "sa" && p.checked[x.id] ? scorePart(exam, x.id, mock, p.answers) : null;
      const w = x.id === "sa" ? scoreWriting(p.grades) : null;
      return `<li><a href="${url(x.id, "", "ueben", exam.id)}"><span class="tl-main"><span class="tile-t">${x.name}</span></span>
        ${s ? `<span class="score ${s.points >= s.max * 0.6 ? "full" : ""}">${s.right} / ${s.total}</span>` : w?.complete ? `<span class="score">${w.points} / 45</span>` : ""}</a></li>`;
    }).join("")}</ul>`).join("")}
    <p class="muted small about">Eigene Übungstexte im telc-Format, keine echten Prüfungsaufgaben. Die mündliche Prüfung ist nicht enthalten.</p>
  </section>`;
}

// ---------- one part ----------
function viewPart(tab) {
  const { exam, mode, pid, a } = ctx;
  const part = partById[pid];
  const live = mode === "sim" && !a.done;
  const parts = live ? PARTS.filter((p) => p.block === a.block) : PARTS;
  const at = parts.indexOf(part);
  const next = parts[at + 1];
  if (live) tab = "";
  const body = { "": taskView, en: translationView, loesung: solutionView, grammatik: grammarView, woerter: vocabView }[tab] || taskView;
  const back = live ? "" : mode === "sim" ? `#/modell/${exam.id}/ergebnis` : `#/modell/${exam.id}`;
  return `<section class="page ex">
    ${ui.header(part.name, back, `${esc(exam.title)} · ${mode === "sim" ? "Simulation" : "Üben"}`)}
    ${live ? `<div class="mockbar"><span>⏱ <b id="ex-time"></b></span><span>${esc(BLOCKS[a.block].name)}</span></div>` : ""}
    <nav class="ex-parts" aria-label="Prüfungsteile">${parts.map((p) => `<a href="${url(p.id)}" class="${p === part ? "on" : ""}" ${p === part ? 'aria-current="page"' : ""}>${p.short}</a>`).join("")}</nav>
    ${live ? "" : `<nav class="tabs ex-tabs" aria-label="Ansicht">${TABS.map(([k, l]) => `<a href="${url(pid, k)}" class="${k === tab ? "on" : ""}" ${k === tab ? 'aria-current="page"' : ""}>${l}</a>`).join("")}</nav>`}
    ${body()}
    <div class="row2">
      ${next ? `<a class="btn ghost grow" href="${url(next.id)}">Weiter: ${next.short}</a>` : ""}
      ${live ? `<button class="btn ${next ? "ghost" : "primary"} grow" data-ex="hand-in">${a.block < 2 ? `Abgeben und weiter zu „${BLOCKS[a.block + 1].name}“` : "Prüfung abgeben"}</button>` : ""}
    </div>
  </section>`;
}

const mark = (n) => {
  if (!isOpen()) return "";
  return ctx.a.answers[n] === keysFor(ctx.exam, ctx.pid, ctx.mock)[n] ? "ok" : "bad";
};
function checkBox() {
  const { mode, pid, a, exam, mock } = ctx;
  if (mode === "sim" && !a.done) return "";
  if (!isOpen()) return `<div class="row2"><button class="btn primary wide" data-ex="check">Prüfen</button></div>`;
  const s = scorePart(exam, pid, mock, a.answers);
  return `<div class="ex-result" id="ex-result" role="status"><b>${s.right} von ${s.total} richtig</b><span>${pts(s.points)} von ${pts(s.max)} Punkten</span>
    <span class="ex-result-act"><a class="btn ghost" href="${url(pid, "loesung")}">Erklärungen</a>${mode === "ueben" ? `<button class="btn ghost" data-ex="reset">Nochmal</button>` : ""}</span></div>`;
}

function select(n, options, label) {
  const v = ctx.a.answers[n];
  const m = mark(n);
  return `<select class="gap ${m || (v !== undefined ? "filled" : "")}" data-n="${n}" aria-label="${label} ${n}" ${m ? "disabled" : ""}>
    <option value="">${ctx.pid.startsWith("sb") ? `${n} …` : "wählen …"}</option>${options.map(([k, l]) => `<option value="${esc(k)}" ${v === k ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
}
function radios(n, options) {
  const v = ctx.a.answers[n];
  const open = isOpen();
  const key = keysFor(ctx.exam, ctx.pid, ctx.mock)[n];
  return `<div class="ex-opts ${options.length === 2 ? "two" : ""}" role="radiogroup" aria-label="Aufgabe ${n}">${options.map(([k, l]) =>
    `<label class="ex-opt ${open && k === key ? "ok" : open && v === k ? "bad" : ""}"><input type="radio" name="q${n}" data-n="${n}" value="${k}" ${v === k ? "checked" : ""} ${open ? "disabled" : ""}><span>${esc(l)}</span></label>`).join("")}</div>`;
}
const RF = [["r", "richtig"], ["f", "falsch"]];
const instr = (t) => `<p class="ex-instr" lang="de">${t}</p>`;
const paras = (t) => t.split(/\n{2,}/).map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");

function taskView() {
  const { exam, pid, mock, a } = ctx;
  if (pid === "sa") return writingView();
  const d = exam[pid];
  let html = "";
  if (pid === "lv1") {
    const letters = Object.keys(d.headings).map((k) => [k, k]);
    html = instr("Lesen Sie zuerst die zehn Überschriften. Lesen Sie dann die fünf Texte und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.")
      + `<ol class="ex-heads">${Object.entries(d.headings).map(([k, [de]]) => `<li data-opt="${k}"><b>${k}</b><span lang="de">${esc(de)}</span></li>`).join("")}</ol>`
      + d.items.map((i) => `<article class="ex-card"><div class="ex-card-top"><b>Text ${i.n}</b> ${select(i.n, letters, "Text")}${fix(i.n)}</div><p lang="de" class="ex-read">${esc(i.text)}</p></article>`).join("");
  } else if (pid === "lv2") {
    html = instr("Lesen Sie den Text und lösen Sie dann die Aufgaben 6 bis 10.")
      + `<article class="ex-card ex-read" lang="de"><h3>${esc(d.title)}</h3>${paras(d.text)}</article>`
      + d.items.map((i) => `<fieldset class="ex-q"><legend lang="de">${i.n}. ${esc(i.q)}</legend>${radios(i.n, i.o.map((o, k) => [String(k), `${"abc"[k]}) ${o}`]))}</fieldset>`).join("");
  } else if (pid === "lv3") {
    const letters = [...Object.keys(d.ads).map((k) => [k, k]), ["x", "x (keine passt)"]];
    html = instr("Lesen Sie die Situationen 11 bis 20 und die Anzeigen a bis l. Finden Sie für jede Situation die passende Anzeige. Wenn keine Anzeige passt, wählen Sie x.")
      + `<ol class="ex-sits">${d.items.map((i) => `<li><span lang="de"><b>${i.n}.</b> ${esc(i.q)}</span><span>${select(i.n, letters, "Situation")}${fix(i.n)}</span></li>`).join("")}</ol>`
      + `<div class="ex-ads">${Object.entries(d.ads).map(([k, [t, de]]) => `<article class="ex-ad" data-opt="${k}" lang="de"><b>${k}</b><h3>${esc(t)}</h3><p>${esc(de)}</p></article>`).join("")}</div>`;
  } else if (pid === "sb1" || pid === "sb2") {
    const t = pid === "sb1" ? mock.teil1 : mock.teil2;
    const byN = Object.fromEntries(t.gaps.map((g) => [g.n, g]));
    html = instr(pid === "sb1"
      ? "Lesen Sie den Text und entscheiden Sie, welches Wort (a, b oder c) in die Lücken 21 bis 30 passt."
      : "Lesen Sie den Text und entscheiden Sie, welches Wort aus dem Kasten in die Lücken 31 bis 40 passt. Sie können jedes Wort nur einmal verwenden.")
      + (pid === "sb2" ? `<div class="wordbank" lang="de">${t.words.map((w) => `<span class="w" data-opt="${esc(w)}">${esc(w)}</span>`).join("")}</div>` : "")
      + `<div class="exam-text" lang="de">${paras(t.text).replace(/\{(\d+)\}/g, (_, n) => `<span class="gapwrap">${select(n, pid === "sb1" ? byN[n].o.map((o, k) => [String(k), `${"abc"[k]}) ${o}`]) : t.words.map((w) => [w, w]), "Lücke")}${fix(n)}</span>`)}</div>`;
  } else {
    const rule = { hv1: "Sie hören diese Texte einmal.", hv2: "Sie hören das Gespräch zweimal.", hv3: "Sie hören jeden Text zweimal." }[pid];
    html = instr(`${esc(d.intro)} Entscheiden Sie, ob die Aussagen richtig oder falsch sind. ${rule} Lesen Sie zuerst die Aussagen.`)
      + (d.script ? `<div class="ex-card">${playButton("all")}</div>` : "")
      + d.items.map((i) => `<fieldset class="ex-q"><legend lang="de">${i.n}. ${esc(i.q)}</legend>${i.script ? playButton(i.n) : ""}${radios(i.n, RF)}</fieldset>`).join("")
      + `<p class="muted small">Die Texte liest die deutsche Stimme deines Geräts. Das Tempo änderst du in den <a href="#/einstellungen">Einstellungen</a>.</p>`;
  }
  return html + checkBox();
}

function fix(n) {
  if (mark(n) !== "bad") return "";
  const k = keysFor(ctx.exam, ctx.pid, ctx.mock)[n];
  const word = ctx.pid === "sb1" ? ctx.mock.teil1.gaps.find((g) => g.n === Number(n)).o[k] : k;
  return `<span class="fix"><span class="sr-only">Richtig: </span>${esc(word)}</span>`;
}

// ---------- listening ----------
const playsLeft = (id) => {
  if (ctx.mode !== "sim" || ctx.a.done) return Infinity;
  return partById[ctx.pid].plays - (ctx.a.plays[`${ctx.pid}-${id}`] || 0);
};
function playLabel(id) {
  const left = playsLeft(id);
  return left === Infinity ? "▶ Anhören" : left > 0 ? `▶ Anhören (noch ${left}-mal)` : "Schon gehört";
}
const playButton = (id) => `<button class="btn ghost ex-play" type="button" data-ex="play" data-id="${id}" ${playsLeft(id) > 0 ? "" : "disabled"}>${playLabel(id)}</button>`;

function resetPlayButtons() {
  document.querySelectorAll(".ex-play").forEach((b) => {
    b.textContent = playLabel(b.dataset.id);
    b.disabled = playsLeft(b.dataset.id) <= 0;
    b.classList.remove("playing");
  });
}
function play(btn) {
  const here = ctx;
  const live = ctx.mode === "sim" && !ctx.a.done;
  if (btn.classList.contains("playing")) {
    if (live) return ui.toast("In der Prüfung läuft der Text bis zum Ende.");
    stopScript();
    return resetPlayButtons();
  }
  if (live && document.querySelector(".ex-play.playing")) return ui.toast("Es läuft gerade ein anderer Text.");
  resetPlayButtons();
  const d = ctx.exam[ctx.pid];
  const id = btn.dataset.id;
  const script = id === "all" ? d.script : d.items.find((i) => String(i.n) === id).script;
  btn.classList.add("playing");
  btn.textContent = live ? "Läuft …" : "■ Stopp";
  playScript(script, {
    onStart() {
      if (live) {
        const k = `${here.pid}-${id}`;
        here.a.plays[k] = (here.a.plays[k] || 0) + 1;
        save();
      }
    },
    onEnd(ok) {
      if (ctx !== here) return;
      resetPlayButtons();
      if (!ok) ui.toast("Der Text konnte nicht vorgelesen werden. Installiere eine deutsche Stimme auf deinem Gerät.");
    },
  });
}

// ---------- help tabs ----------
const bracket = (t) => paras(t).replace(/\[([^\]]+)\]/g, '<mark class="ex-ans" lang="de">[$1]</mark>');
const pair = (de, en) => `<div class="ex-pair"><p lang="de" class="ex-read">${esc(de)}</p><p class="ex-en" lang="en">${esc(en)}</p></div>`;
const script = (lines) => lines.map(([, de, en]) => pair(de, en)).join("");

function translationView() {
  const { exam, pid } = ctx;
  const d = exam[pid];
  if (pid === "lv1") return `<h2>Überschriften</h2>${Object.entries(d.headings).map(([k, [de, en]]) => pair(`${k}) ${de}`, en)).join("")}<h2>Texte</h2>${d.items.map((i) => pair(`${i.n}. ${i.text}`, i.en)).join("")}`;
  if (pid === "lv2") return `<div class="ex-card ex-read" lang="en">${paras(d.en)}</div><h2>Aufgaben</h2>${d.items.map((i) => pair(`${i.n}. ${i.q} ${i.o.map((o, k) => `${"abc"[k]}) ${o}`).join(" ")}`, i.qen)).join("")}`;
  if (pid === "lv3") return `<h2>Situationen</h2>${d.items.map((i) => pair(`${i.n}. ${i.q}`, i.qen)).join("")}<h2>Anzeigen</h2>${Object.entries(d.ads).map(([k, [t, de, en]]) => pair(`${k}) ${t}: ${de}`, en)).join("")}`;
  if (pid === "sb1") return `<p class="muted">The German answer is in brackets at each gap.</p><div class="ex-card ex-read" lang="en">${bracket(exam.sb.en1)}</div>`;
  if (pid === "sb2") return `<p class="muted">The German answer is in brackets at each gap.</p><div class="ex-card ex-read" lang="en">${bracket(exam.sb.en2)}</div>`;
  if (pid === "sa") {
    const t = writingOf(exam);
    return pair(t.sit_de, t.sit_en) + pair(t.input_de.replace(/\n/g, " "), t.input_en.replace(/\n/g, " ")) + `<h2>Leitpunkte</h2>${t.lp.map((l, k) => pair(`${k + 1}. ${l.de}`, l.en)).join("")}`;
  }
  return `<p class="muted">${esc(d.introEn)}</p>${d.script ? `<h2>Hörtext</h2>${script(d.script)}<h2>Aussagen</h2>${d.items.map((i) => pair(`${i.n}. ${i.q}`, i.qen)).join("")}`
    : d.items.map((i) => `<h3 lang="de">${i.n}. ${esc(i.q)}</h3><p class="ex-en" lang="en">${esc(i.qen)}</p>${script(i.script)}`).join("")}`;
}

function answerText(pid, n, k) {
  const { exam, mock } = ctx;
  if (k === undefined) return "keine Antwort";
  if (pid === "lv1") return `${k}) ${exam.lv1.headings[k][0]}`;
  if (pid === "lv2") return `${"abc"[k]}) ${exam.lv2.items.find((i) => i.n === n).o[k]}`;
  if (pid === "lv3") return k === "x" ? "x: keine Anzeige passt" : `${k}) ${exam.lv3.ads[k][0]}`;
  if (pid === "sb1") return `${"abc"[k]}) ${mock.teil1.gaps.find((g) => g.n === n).o[k]}`;
  return k === "r" ? "richtig" : k === "f" ? "falsch" : k;
}

function solutionView() {
  const { exam, pid, mock, a } = ctx;
  if (pid === "sa") {
    return `<div class="letter ex-model">${writingOf(exam).model.map((m) => `<div class="ex-pair"><p lang="de">${m.lp ? `<span class="chip">Punkt ${m.lp}</span> ` : ""}${esc(m.de)}</p><p class="ex-en" lang="en">${esc(m.en)}</p>${m.g ? `<p class="why">${esc(m.g)}</p>` : ""}</div>`).join("")}</div>`;
  }
  const sb = pid.startsWith("sb");
  const items = sb ? (pid === "sb1" ? mock.teil1 : mock.teil2).gaps : exam[pid].items;
  const keys = keysFor(exam, pid, mock);
  return `${isOpen() ? "" : `<p class="note">Versuch die Aufgabe am besten zuerst selbst.</p>`}<ol class="explain ex-explain">${items.map((i) => {
    const mine = a.answers[i.n];
    const ok = mine === keys[i.n];
    const tag = !isOpen() ? "" : ok ? `<span class="tag ok">richtig</span>` : `<span class="tag bad">deine Antwort: ${esc(answerText(pid, i.n, mine))}</span>`;
    const not = pid === "sb1" ? exam.sb.whyNot[i.n] : "";
    return `<li value="${i.n}" class="${isOpen() ? (ok ? "ok" : "bad") : ""}">${i.q ? `<p lang="de">${esc(i.q)}</p>` : ""}
      <p><b lang="de">${esc(answerText(pid, i.n, keys[i.n]))}</b> ${tag}</p>
      <p class="why">${esc(i.why)}</p>${not ? `<p class="why"><b>Why not the others?</b> ${esc(not)}</p>` : ""}
      ${i.g && grammarById[i.g] ? `<p><a href="#/grammatik/${i.g}">${esc(grammarById[i.g].de.split(":")[0])} wiederholen</a></p>` : ""}</li>`;
  }).join("")}</ol>`;
}

function grammarView() {
  const { exam, pid } = ctx;
  const notes = pid === "sa" ? [["konnektor", "Use at least four connectors: weil, deshalb, außerdem, obwohl."], ["nebensatz", "Check every weil/dass/wenn clause: is the verb at the end?"], ["konj2", "Suggestions and polite requests: Wir könnten …, Könnten Sie …"]] : (exam[pid] || exam.sb).grammar;
  return `<ul class="ex-gram">${notes.map(([id, note]) => `<li><h3>${esc(grammarById[id].de)}</h3><p>${esc(note)}</p><a href="#/grammatik/${id}">Lektion öffnen</a></li>`).join("")}</ul>`;
}

function vocabView() {
  const { exam, pid } = ctx;
  if (pid === "sa") return `<p class="muted">Die passenden Redemittel findest du hier:</p><div class="row2 wrap"><a class="btn ghost" href="#/lernen/schreiben">Redemittel für Briefe</a><a class="btn ghost" href="#/schreiben/guide">Strategie und Textrahmen</a></div>`;
  const items = (exam[pid] || exam.sb).vocab.map(([de]) => itemById[`v-${hash(de)}`]);
  return `<p class="muted">Gespeicherte Wörter kannst du unter „Üben“ als Karteikarten lernen.</p><ul class="items">${items.map((i) => ui.itemRow(i)).join("")}</ul>`;
}

// ---------- writing ----------
const countWords = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);
function writingView() {
  const { exam, a, mode } = ctx;
  const t = writingOf(exam);
  const live = mode === "sim" && !a.done;
  const s = scoreWriting(a.grades);
  return `${instr("Antworten Sie auf die E-Mail. Schreiben Sie etwas zu allen vier Punkten. Vergessen Sie nicht Datum, Anrede, Einleitung und Schluss.")}
    <p lang="de"><b>${esc(t.sit_de)}</b></p>
    <div class="ex-card ex-read" lang="de">${esc(t.input_de).replace(/\n/g, "<br>")}</div>
    <ol class="ex-lp" lang="de">${t.lp.map((l) => `<li>${esc(l.de)}</li>`).join("")}</ol>
    <label class="field" for="ex-text">Dein Text <span class="muted small" id="ex-words">${countWords(a.text)} Wörter</span></label>
    <textarea id="ex-text" class="ex-text" lang="de" spellcheck="false" rows="14" ${mode === "sim" && a.done ? "readonly" : ""}>${esc(a.text)}</textarea>
    ${live ? "" : `<h2>Selbst bewerten</h2><p class="muted">Vergleiche deinen Text mit der <a href="${url("sa", "loesung")}">Musterlösung</a> und sei ehrlich. Eine Lehrkraft bewertet vielleicht anders.</p>
      ${CRITERIA.map(([c, q, opts]) => `<fieldset class="ex-q"><legend>${q}</legend><div class="ex-opts">${opts.map((o, k) => `<label class="ex-opt"><input type="radio" name="${c}" data-grade="${c}" value="${GRADES[k]}" ${a.grades[c] === GRADES[k] ? "checked" : ""}><span>${o} <small>${GRADES[k]} P.</small></span></label>`).join("")}</div></fieldset>`).join("")}
      <p class="ex-result" role="status" id="ex-wscore">${writingScore(s)}</p>`}`;
}
const writingScore = (s) => (s.complete ? `<b>${s.points} von 45 Punkten</b>` : "Wähle bei allen drei Fragen eine Antwort.");

// ---------- simulation ----------
function tick() {
  const el = document.getElementById("ex-time");
  if (!el || !ctx) return clearInterval(ticker);
  const left = Math.ceil((ctx.a.deadline - Date.now()) / 1000);
  if (left <= 0) {
    clearInterval(ticker);
    nextBlock(true);
    return;
  }
  el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  el.parentElement.classList.toggle("ex-late", left <= 300);
}

function startSim(id) {
  const old = store.sim[id];
  if (old && !old.done && !confirm("Es läuft schon eine Prüfung. Neu anfangen?")) return;
  store.sim[id] = { block: 0, deadline: Date.now() + BLOCKS[0].minutes * 60000, answers: {}, plays: {}, text: "", grades: {}, done: false };
  save();
  ui.go(`#/modell/${id}/sim/lv1`);
}

function nextBlock(navigate) {
  const { a, exam } = ctx;
  stopScript();
  if (a.block < BLOCKS.length - 1) {
    a.block++;
    a.deadline = Date.now() + BLOCKS[a.block].minutes * 60000;
  } else {
    a.done = true;
    (store.results[exam.id] ??= []).push({ date: today(), ...result(exam, a) });
    appState.activity[today()] = (appState.activity[today()] || 0) + 1;
    saveApp();
  }
  save();
  if (navigate) ui.go(a.done ? `#/modell/${exam.id}/ergebnis` : url(PARTS.find((p) => p.block === a.block).id));
}
const result = (exam, a) => { const r = scoreExam(exam, mockOf(exam), a.answers, a.grades); return { total: r.total, groups: r.groups, complete: r.complete }; };

function viewResult(exam) {
  const a = store.sim[exam.id];
  const r = scoreExam(exam, mockOf(exam), a.answers, a.grades);
  const before = (store.results[exam.id] || []).slice(0, -1).filter((x) => x.complete);
  return `<section class="page ex">
    ${ui.header("Dein Ergebnis", `#/modell/${exam.id}`, esc(exam.title))}
    <div class="today card-paper"><div class="today-main">
      <p class="big">${pts(r.total)} <span>von ${WRITTEN_MAX} Punkten</span></p>
      <p class="verdict ${r.complete ? (r.passed ? "good" : "again") : "ok"}">${!r.complete ? "Vorläufig: Bewerte noch deinen Text." : r.passed ? "Schriftlicher Teil bestanden." : `Noch nicht bestanden. Es fehlen ${pts(PASS - r.total)} Punkte.`}</p>
      <p class="muted">Zum Bestehen brauchst du ${PASS} Punkte (60 %). Die mündliche Prüfung zählt extra.</p>
    </div>${r.complete ? "" : `<a class="btn primary" href="#/modell/${exam.id}/sim/sa">Text bewerten</a>`}</div>
    <h2>Nach Prüfungsteil</h2>
    <ul class="prog-list">${Object.entries(r.groups).map(([g, v]) => `<li><span>${g}</span><span class="muted">${pts(v)} / ${GROUP_MAX[g]}</span><span class="bar"><span style="width:${(v / GROUP_MAX[g]) * 100}%"></span></span></li>`).join("")}</ul>
    <h2>Fehler ansehen</h2>
    <ul class="topic-list">${PARTS.filter((p) => p.id !== "sa").map((p) => { const s = scorePart(exam, p.id, mockOf(exam), a.answers); return `<li><a href="#/modell/${exam.id}/sim/${p.id}?tab=loesung"><span class="tl-main"><span class="tile-t">${p.name}</span></span><span class="score ${s.points >= s.max * 0.6 ? "full" : ""}">${s.right} / ${s.total}</span></a></li>`; }).join("")}</ul>
    ${before.length ? `<h2>Frühere Versuche</h2><ul>${before.map((x) => `<li>${x.date.split("-").reverse().join(".")}: ${pts(x.total)} Punkte</li>`).join("")}</ul>` : ""}
    <div class="row2"><button class="btn ghost grow" data-ex="start" data-id="${exam.id}">Prüfung wiederholen</button></div>
  </section>`;
}

// ---------- events ----------
function refreshUsed() {
  if (!ctx || !["lv1", "sb2"].includes(ctx.pid)) return;
  const keys = Object.keys(keysFor(ctx.exam, ctx.pid, ctx.mock));
  const used = new Set(keys.map((n) => ctx.a.answers[n]));
  document.querySelectorAll(".ex [data-opt]").forEach((el) => el.classList.toggle("used", used.has(el.dataset.opt)));
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-ex]");
  if (!el) return;
  const act = el.dataset.ex;
  if (act === "start") return startSim(el.dataset.id);
  if (!ctx) return;
  if (act === "play") play(el);
  if (act === "check") {
    const open = Object.keys(keysFor(ctx.exam, ctx.pid, ctx.mock)).filter((n) => ctx.a.answers[n] === undefined).length;
    if (open && !confirm(`Noch ${open} Aufgaben offen. Trotzdem prüfen?`)) return;
    ctx.a.checked[ctx.pid] = true;
    save();
    ui.go(location.hash);
    document.getElementById("ex-result")?.scrollIntoView({ block: "center" });
  }
  if (act === "reset") {
    for (const n of Object.keys(keysFor(ctx.exam, ctx.pid, ctx.mock))) delete ctx.a.answers[n];
    delete ctx.a.checked[ctx.pid];
    save();
    ui.go(location.hash);
  }
  if (act === "hand-in") {
    const open = PARTS.filter((p) => p.block === ctx.a.block).flatMap((p) => Object.keys(keysFor(ctx.exam, p.id, ctx.mock))).filter((n) => ctx.a.answers[n] === undefined).length;
    if (confirm(`${open ? `Noch ${open} Aufgaben offen. ` : ""}Nach dem Abgeben kannst du nicht zurück. Abgeben?`)) nextBlock(true);
  }
});
document.addEventListener("change", (e) => {
  const t = e.target;
  if (!ctx) return;
  if (t.dataset.n) {
    if (t.value === "") delete ctx.a.answers[t.dataset.n];
    else ctx.a.answers[t.dataset.n] = t.value;
    if (t.tagName === "SELECT") t.classList.toggle("filled", t.value !== "");
    save();
    refreshUsed();
  }
  if (t.dataset.grade) {
    ctx.a.grades[t.dataset.grade] = Number(t.value);
    const list = store.results[ctx.exam.id];
    if (ctx.mode === "sim" && ctx.a.done && list?.length) Object.assign(list.at(-1), result(ctx.exam, ctx.a));
    save();
    document.getElementById("ex-wscore").innerHTML = writingScore(scoreWriting(ctx.a.grades)) + (ctx.mode === "sim" ? ` <a href="#/modell/${ctx.exam.id}/ergebnis">Zum Ergebnis</a>` : "");
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id !== "ex-text" || !ctx) return;
  ctx.a.text = e.target.value;
  document.getElementById("ex-words").textContent = `${countWords(ctx.a.text)} Wörter`;
  save();
});
