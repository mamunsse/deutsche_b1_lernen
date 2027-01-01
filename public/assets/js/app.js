import {
  TOPICS, topicById, GRAMMAR, grammarById, ITEMS, itemById, itemsFor,
  state, save, exportData, importData, resetProgress, toggleSaved,
  today, streak, rate, isDue, dueItems, statsFor, INTERVALS, LEARNED_BOX,
  speak, canSpeak, germanVoices, compare, hint, shuffle, esc,
} from "./lib.js";
import { EXAM } from "../data/exam.js";
import { MOCKTESTS, mockById } from "../data/mocktests.js";
import { initExam, viewModell, afterModell, leaveModell, examList } from "./exam.js";
import { renderSchreiben, leaveSchreiben } from "./schreiben.js";

const $view = document.getElementById("view");
const $nav = document.getElementById("nav");

// ---------- icons ----------
const ICONS = {
  speak: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none"/>',
  save: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" fill="none"/><circle cx="12" cy="12" r="3"/>',
  back: '<path d="M15 5l-7 7 7 7" fill="none"/>',
  close: '<path d="M6 6l12 12M18 6L6 18" fill="none"/>',
  home: '<path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" fill="none"/>',
  cards: '<rect x="3" y="6" width="14" height="14" rx="2" fill="none"/><path d="M7 3h12a2 2 0 0 1 2 2v12" fill="none"/>',
  book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z M20 4h-5a3 3 0 0 0-1 0" fill="none"/><path d="M14 7a3 3 0 0 1 3-3h3v14h-4a2 2 0 0 0-2 2" fill="none"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13" fill="none"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  exam: '<path d="M4 20h4L19 9l-4-4L4 16z" fill="none"/><path d="M13.5 6.5l4 4" fill="none"/>',
  check: '<path d="M5 12l5 5 9-10" fill="none"/>',
};
const icon = (name, label = "") =>
  `<svg class="ic" viewBox="0 0 24 24" aria-hidden="${label ? "false" : "true"}"${label ? ` role="img" aria-label="${esc(label)}"` : ""}>${ICONS[name]}</svg>`;

// ---------- theme ----------
function applyTheme() {
  const t = state.settings.theme;
  if (t === "auto") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", t);
}
applyTheme();

// ---------- toast ----------
let toastTimer;
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

// ---------- routing ----------
function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query = ""] = raw.split("?");
  const parts = path.split("/").filter(Boolean);
  const params = Object.fromEntries(new URLSearchParams(query));
  return { parts, params };
}

const NAV = [
  { href: "#/", key: "", label: "Start", icon: "home" },
  { href: "#/lernen", key: "lernen", label: "Lernen", icon: "list" },
  { href: "#/ueben", key: "ueben", label: "Üben", icon: "cards" },
  { href: "#/grammatik", key: "grammatik", label: "Grammatik", icon: "book" },
  { href: "#/pruefung", key: "pruefung", label: "Prüfung", icon: "exam" },
  { href: "#/mehr", key: "mehr", label: "Mehr", icon: "more" },
];
const MORE_KEYS = ["mehr", "gespeichert", "fortschritt", "einstellungen"];
const EXAM_KEYS = ["pruefung", "modell", "test", "schreiben"];

function renderNav(active) {
  const key = MORE_KEYS.includes(active) ? "mehr" : EXAM_KEYS.includes(active) ? "pruefung" : active;
  $nav.innerHTML = NAV.map(
    (n) => `<a href="${n.href}" class="${n.key === key ? "on" : ""}" ${n.key === key ? 'aria-current="page"' : ""}>${icon(n.icon)}<span>${n.label}</span></a>`
  ).join("");
}

function route() {
  if (canSpeak()) speechSynthesis.cancel();
  leaveModell();
  leaveSchreiben();
  const { parts, params } = parseHash();
  const [a, b] = parts;
  renderNav(a || "");
  document.body.classList.toggle("in-session", a === "ueben" && b === "los");
  let html;
  switch (a) {
    case undefined: html = viewHome(); break;
    case "lernen": html = b ? viewTopic(b, params) : viewTopics(); break;
    case "ueben": html = b === "los" ? viewSession() : viewPracticeSetup(params); break;
    case "grammatik": html = b ? viewLesson(b) : viewGrammarList(); break;
    case "gespeichert": html = viewSaved(); break;
    case "pruefung": html = b === "info" ? viewExam() : viewExamHub(); break;
    case "modell": html = viewModell(parts, params); break;
    case "schreiben": html = `<div class="sw-root" id="schreiben"></div>`; break;
    case "fortschritt": html = viewProgress(); break;
    case "einstellungen": html = viewSettings(); break;
    case "mehr": html = viewMore(); break;
    case "test": html = b ? viewMock(b) : viewMockList(); break;
    default: html = `<section class="page"><h1>Seite nicht gefunden</h1><p><a href="#/">Zur Startseite</a></p></section>`;
  }
  $view.innerHTML = html;
  if (a === "schreiben") renderSchreiben(document.getElementById("schreiben"), parts);
  if (a === "modell") afterModell();
  if (!(a === "ueben" && b === "los")) window.scrollTo(0, 0);
  afterRender(a, b);
}
window.addEventListener("hashchange", route);
initExam({
  header, icon, itemRow, toast,
  go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  },
});

function afterRender(a, b) {
  const title = $view.querySelector("h1")?.textContent;
  document.title = title ? `${title} – B1 Deutsch` : "B1 Deutsch";
  if (a === "ueben" && b === "los") sessionAfterRender();
  if (a === "ueben" && !b) updateSetupCount();
  clearInterval(mockTimer);
  if (a === "test" && b) startMockTimer();
}

// ---------- shared pieces ----------
function header(title, back, sub = "") {
  return `<header class="pagehead">
    ${back ? `<a class="iconbtn" href="${back}" aria-label="Zurück">${icon("back")}</a>` : ""}
    <div><h1>${esc(title)}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}</div>
  </header>`;
}

function grammarChips(ids) {
  return ids
    .filter((g) => grammarById[g])
    .map((g) => `<a class="chip gram" href="#/grammatik/${g}">${esc(grammarById[g].de.split(":")[0])}</a>`)
    .join("");
}

function itemRow(item, { chips = true } = {}) {
  const saved = !!state.saved[item.id];
  const box = state.srs[item.id]?.box;
  return `<li class="row ${saved ? "is-saved" : ""}" data-id="${item.id}">
    <div class="row-text" data-action="peek" tabindex="0" role="button" aria-label="Übersetzung zeigen oder verstecken">
      <p class="de" lang="de">${esc(item.de)}${item.plural ? ` <span class="pl">· ${esc(item.plural)}</span>` : ""}</p>
      <p class="en" lang="en">${esc(item.en)}</p>
      ${chips && item.grammar.length ? `<div class="chips">${grammarChips(item.grammar)}</div>` : ""}
    </div>
    <div class="row-actions">
      ${box !== undefined ? `<span class="box" title="Lernkasten ${box}">${"●".repeat(box)}${"○".repeat(5 - box)}</span>` : ""}
      ${canSpeak() ? `<button class="iconbtn" data-action="speak" aria-label="Vorlesen">${icon("speak")}</button>` : ""}
      <button class="iconbtn save ${saved ? "on" : ""}" data-action="save" aria-pressed="${saved}" aria-label="${saved ? "Gespeichert" : "Speichern"}">${icon("save")}</button>
    </div>
  </li>`;
}

function listClass() {
  const s = state.settings;
  return `items ${s.hideDe ? "hide-de" : ""} ${s.showEn || s.hideDe ? "" : "hide-en"}`;
}

function displayToggles() {
  const s = state.settings;
  return `<div class="toggles" role="group" aria-label="Anzeige">
    <label class="switch"><input type="checkbox" data-setting="showEn" ${s.showEn ? "checked" : ""} ${s.hideDe ? "disabled" : ""}><span>Englisch zeigen</span></label>
    <label class="switch"><input type="checkbox" data-setting="hideDe" ${s.hideDe ? "checked" : ""}><span>Deutsch verstecken</span></label>
  </div>
  ${s.hideDe ? `<p class="note">Lies den englischen Satz, sag ihn auf Deutsch und tippe dann auf die Karte, um zu prüfen.</p>` : ""}`;
}

function bar(value, total) {
  const pct = total ? Math.round((value / total) * 100) : 0;
  return `<span class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></span>`;
}

// ---------- views ----------
function viewHome() {
  const due = dueItems().length;
  const done = state.activity[today()] || 0;
  const goal = state.settings.goal;
  const st = streak();
  const all = statsFor(ITEMS.filter((i) => i.topic));
  const startHref = due ? "#/ueben?src=due" : "#/ueben?src=new";
  const topics = TOPICS.filter((t) => t.group === "alltag");
  return `<section class="page home">
    <header class="hero">
      <p class="hello">${greeting()}</p>
      <h1>Deutsch B1</h1>
      <p class="sub">Sätze, Wörter und Grammatik für die telc-Prüfung</p>
    </header>

    <div class="today card-paper">
      <div class="today-main">
        <p class="big">${due ? `${due} <span>Karten fällig</span>` : done >= goal ? "Tagesziel geschafft" : "Neue Karten lernen"}</p>
        <p class="muted">Heute ${done} von ${goal} Karten · ${st ? `${st} ${st === 1 ? "Tag" : "Tage"} in Folge` : "Starte heute deine Serie"}</p>
        ${bar(Math.min(done, goal), goal)}
      </div>
      <a class="btn primary" href="${startHref}">${due ? "Wiederholen" : "Jetzt üben"}</a>
    </div>

    <div class="stats3">
      <div><b>${all.learned}</b><span>gelernt</span></div>
      <div><b>${all.seen}</b><span>gesehen</span></div>
      <div><b>${Object.keys(state.saved).length}</b><span>gespeichert</span></div>
    </div>

    <h2>Themen</h2>
    <ul class="topic-grid">
      ${topics.map(topicTile).join("")}
    </ul>
    <h2>Prüfung</h2>
    <ul class="topic-grid">
      ${TOPICS.filter((t) => t.group === "pruefung").map(topicTile).join("")}
      <li><a class="tile" href="#/pruefung"><span class="tile-ic">🎓</span><span class="tile-t">Ganze Prüfung</span><span class="tile-s">Lesen, Hören, Schreiben</span></a></li>
      <li><a class="tile" href="#/test"><span class="tile-ic">🧩</span><span class="tile-t">Modelltests Sprachbausteine</span><span class="tile-s">${MOCKTESTS.length} Tests · Teil 1 + 2</span></a></li>
      <li><a class="tile" href="#/pruefung/info"><span class="tile-ic">📝</span><span class="tile-t">So läuft die Prüfung</span><span class="tile-s">Aufbau & Tipps</span></a></li>
    </ul>
  </section>`;
}

function greeting() {
  const h = new Date().getHours();
  return h < 11 ? "Guten Morgen" : h < 18 ? "Guten Tag" : "Guten Abend";
}

function topicTile(t) {
  const st = statsFor(ITEMS.filter((i) => i.topic === t.id));
  return `<li><a class="tile" href="#/lernen/${t.id}">
    <span class="tile-ic" aria-hidden="true">${t.icon}</span>
    <span class="tile-t">${esc(t.de)}</span>
    <span class="tile-s">${st.learned} / ${st.total} gelernt</span>
    ${bar(st.learned, st.total)}
  </a></li>`;
}

function viewTopics() {
  const groups = [
    ["alltag", "Alltagsthemen"],
    ["pruefung", "Redemittel für die Prüfung"],
  ];
  return `<section class="page">
    ${header("Lernen", "", "Wähle ein Thema – Sätze und Wörter mit Übersetzung")}
    ${groups
      .map(
        ([g, label]) => `<h2>${label}</h2><ul class="topic-list">
        ${TOPICS.filter((t) => t.group === g)
          .map((t) => {
            const items = ITEMS.filter((i) => i.topic === t.id);
            const st = statsFor(items);
            return `<li><a href="#/lernen/${t.id}">
              <span class="tile-ic" aria-hidden="true">${t.icon}</span>
              <span class="tl-main"><span class="tile-t">${esc(t.de)}</span><span class="tile-s">${esc(t.en)} · ${items.length} Karten</span></span>
              <span class="tl-prog">${bar(st.learned, st.total)}</span>
            </a></li>`;
          })
          .join("")}
      </ul>`
      )
      .join("")}
  </section>`;
}

function viewTopic(id, params) {
  const t = topicById[id];
  if (!t) return `<section class="page">${header("Thema nicht gefunden", "#/lernen")}</section>`;
  const tab = params.tab === "woerter" ? "woerter" : "saetze";
  const sentences = ITEMS.filter((i) => i.topic === id && i.kind === "s");
  const words = ITEMS.filter((i) => i.topic === id && i.kind === "w");
  const gram = params.g || "";
  const gramIds = [...new Set(sentences.flatMap((s) => s.grammar))].filter((g) => grammarById[g]);
  let list = tab === "woerter" ? words : sentences;
  if (tab === "saetze" && gram) list = list.filter((s) => s.grammar.includes(gram));
  return `<section class="page">
    ${header(t.de, "#/lernen", esc(t.en))}
    ${words.length ? `<div class="tabs" role="tablist">
      <a role="tab" href="#/lernen/${id}" aria-selected="${tab === "saetze"}" class="${tab === "saetze" ? "on" : ""}">Sätze (${sentences.length})</a>
      <a role="tab" href="#/lernen/${id}?tab=woerter" aria-selected="${tab === "woerter"}" class="${tab === "woerter" ? "on" : ""}">Wörter (${words.length})</a>
    </div>` : ""}
    ${displayToggles()}
    ${tab === "saetze" && gramIds.length ? `<label class="field inline">Grammatik
      <select data-action="topic-gram" data-topic="${id}">
        <option value="">Alle Sätze</option>
        ${gramIds.map((g) => `<option value="${g}" ${g === gram ? "selected" : ""}>${esc(grammarById[g].de)}</option>`).join("")}
      </select></label>` : ""}
    <ul class="${listClass()}">${list.map((i) => itemRow(i)).join("")}</ul>
    <div class="sticky-cta">
      <a class="btn primary wide" href="#/ueben?topic=${id}&kind=${tab === "woerter" ? "w" : "s"}${gram ? `&grammar=${gram}` : ""}">Diese ${tab === "woerter" ? "Wörter" : "Sätze"} üben</a>
    </div>
  </section>`;
}

// ---------- practice ----------
let setup = null;
function defaultSetup(params) {
  return {
    src: params.src || (params.topic || params.grammar ? "all" : dueItems().length ? "due" : "new"),
    topics: params.topic ? [params.topic] : [],
    grammar: params.grammar || "",
    kind: params.kind || "s",
    direction: state.settings.direction,
    answer: state.settings.answer,
    count: 20,
  };
}

function setupPool(s) {
  let kinds = s.kind === "w" ? ["w"] : s.kind === "both" ? ["s", "w"] : ["s"];
  if (s.grammar && kinds.includes("s")) kinds = [...kinds, "g"];
  let pool = s.src === "saved"
    ? ITEMS.filter((i) => state.saved[i.id])
    : itemsFor({ topics: s.topics, grammar: s.grammar ? [s.grammar] : [], kinds });
  if (s.src === "saved") {
    if (s.topics.length) pool = pool.filter((i) => s.topics.includes(i.topic));
    if (s.grammar) pool = pool.filter((i) => i.grammar.includes(s.grammar));
  }
  if (s.src === "due") pool = pool.filter((i) => isDue(i.id));
  if (s.src === "new") pool = pool.filter((i) => !state.srs[i.id]);
  return pool;
}

function viewPracticeSetup(params) {
  setup = defaultSetup(params);
  const s = setup;
  const opt = (name, value, label, extra = "") =>
    `<label class="pill"><input type="radio" name="${name}" value="${value}" ${String(s[name]) === String(value) ? "checked" : ""}><span>${label}${extra}</span></label>`;
  const dueN = dueItems().length;
  return `<section class="page">
    ${header("Üben", "", "Karteikarten mit Lernkasten – was du nicht weißt, kommt öfter wieder")}
    <form class="setup" id="setup">
      <fieldset><legend>Welche Karten?</legend>
        ${opt("src", "due", "Fällige", ` <em>${dueN}</em>`)}
        ${opt("src", "new", "Neue")}
        ${opt("src", "all", "Alle")}
        ${opt("src", "saved", "Gespeicherte", ` <em>${Object.keys(state.saved).length}</em>`)}
      </fieldset>
      <fieldset><legend>Inhalt</legend>
        ${opt("kind", "s", "Sätze")}
        ${opt("kind", "w", "Wörter mit Artikel")}
        ${opt("kind", "both", "Beides")}
      </fieldset>
      <fieldset><legend>Richtung</legend>
        ${opt("direction", "en-de", "Englisch → Deutsch", '<small>Deutsch ist versteckt – du denkst den deutschen Satz</small>')}
        ${opt("direction", "de-en", "Deutsch → Englisch", "<small>Verstehen üben</small>")}
      </fieldset>
      <fieldset><legend>Antwort</legend>
        ${opt("answer", "think", "Im Kopf", "<small>Lösung zeigen und selbst bewerten</small>")}
        ${opt("answer", "type", "Eintippen", "<small>Die App vergleicht Wort für Wort</small>")}
      </fieldset>
      <fieldset class="topics-pick"><legend>Themen <small>(keins gewählt = alle)</small></legend>
        ${TOPICS.map((t) => `<label class="pill sm"><input type="checkbox" name="topics" value="${t.id}" ${s.topics.includes(t.id) ? "checked" : ""}><span>${t.icon} ${esc(t.de)}</span></label>`).join("")}
      </fieldset>
      <label class="field">Grammatik
        <select name="grammar">
          <option value="">Alle</option>
          ${GRAMMAR.map((g) => `<option value="${g.id}" ${g.id === s.grammar ? "selected" : ""}>${esc(g.de)}</option>`).join("")}
        </select>
      </label>
      <fieldset><legend>Anzahl</legend>
        ${opt("count", 10, "10")}${opt("count", 20, "20")}${opt("count", 50, "50")}
      </fieldset>
      <div class="sticky-cta">
        <button class="btn primary wide" type="submit" id="startbtn">Los geht's</button>
      </div>
    </form>
  </section>`;
}

function readSetup() {
  const f = document.getElementById("setup");
  if (!f) return;
  const fd = new FormData(f);
  setup = {
    src: fd.get("src"),
    kind: fd.get("kind"),
    direction: fd.get("direction"),
    answer: fd.get("answer"),
    topics: fd.getAll("topics"),
    grammar: fd.get("grammar") || "",
    count: Number(fd.get("count")),
  };
}

function updateSetupCount() {
  readSetup();
  const n = setupPool(setup).length;
  const btn = document.getElementById("startbtn");
  if (!btn) return;
  btn.disabled = n === 0;
  btn.textContent = n === 0 ? emptyPoolText(setup) : `Los geht's · ${Math.min(n, setup.count)} Karten`;
}

function emptyPoolText(s) {
  if (s.src === "due") return "Keine fälligen Karten – wähle „Neue“";
  if (s.src === "saved") return "Noch nichts gespeichert";
  if (s.src === "new") return "Alles schon gesehen – wähle „Alle“";
  return "Keine Karten für diese Auswahl";
}

let session = null;
function startSession(s, items) {
  state.settings.direction = s.direction;
  state.settings.answer = s.answer;
  save();
  const pool = items || setupPool(s);
  // due first, then unseen, then the rest
  const due = shuffle(pool.filter((i) => isDue(i.id)));
  const fresh = shuffle(pool.filter((i) => !state.srs[i.id]));
  const rest = shuffle(pool.filter((i) => state.srs[i.id] && !isDue(i.id)));
  const queue = [...due, ...fresh, ...rest].slice(0, items ? items.length : s.count);
  session = { cfg: s, queue, idx: 0, revealed: false, typed: "", hinted: false, results: [] };
  location.hash = "#/ueben/los";
}

function viewSession() {
  if (!session) return `<section class="page">${header("Üben", "#/ueben")}<p>Keine aktive Übung. <a href="#/ueben">Neue Übung starten</a></p></section>`;
  if (session.idx >= session.queue.length) return viewSummary();
  const { cfg, queue, idx, revealed } = session;
  const item = queue[idx];
  const enToDe = cfg.direction === "en-de";
  const typing = cfg.answer === "type";
  const card = state.srs[item.id];
  const result = revealed && typing && session.typed ? compare(session.typed, enToDe ? item.de : item.en) : null;
  const next = (g) => {
    const box = g === "good" ? Math.min((card?.box ?? 0) + 1, 5) : g === "ok" ? Math.max(card?.box ?? 0, 1) : 0;
    const d = INTERVALS[box];
    return d === 0 ? "heute" : d === 1 ? "morgen" : `in ${d} Tagen`;
  };
  const suggested = result ? (result.exact || result.score >= 0.9 ? "good" : result.score >= 0.6 ? "ok" : "again") : "";
  const topic = item.topic ? topicById[item.topic] : null;
  const promptText = enToDe ? item.en : item.de;
  const answerText = enToDe ? item.de : item.en;

  return `<section class="session">
    <div class="session-top">
      <a class="iconbtn" href="#/ueben" aria-label="Übung beenden">${icon("close")}</a>
      ${bar(idx, queue.length)}
      <span class="count">${idx + 1}/${queue.length}</span>
    </div>

    <article class="flash ${revealed ? "revealed" : ""}" aria-live="polite">
      <p class="flash-meta">${topic ? `${topic.icon} ${esc(topic.de)}` : item.grammar[0] ? `📘 ${esc(grammarById[item.grammar[0]].de)}` : ""}
        ${card ? `<span class="box">Kasten ${card.box}</span>` : `<span class="box new">neu</span>`}</p>
      <p class="flash-q">${enToDe ? (item.kind === "w" ? "Wie heißt das auf Deutsch – mit Artikel?" : "Wie sagt man das auf Deutsch?") : "Was bedeutet das?"}</p>
      <p class="prompt ${enToDe ? "en" : "de"}" lang="${enToDe ? "en" : "de"}">${esc(promptText)}
        ${!enToDe && canSpeak() ? `<button class="iconbtn" data-action="speak-text" data-text="${esc(item.de)}" aria-label="Vorlesen">${icon("speak")}</button>` : ""}</p>

      ${session.hinted && !revealed && enToDe ? `<p class="hint" lang="de">${esc(hint(item.de))}</p>` : ""}

      ${typing && !revealed ? `<form id="answerform" class="answer">
          <label class="sr-only" for="answer">Deine Antwort</label>
          <textarea id="answer" rows="2" lang="${enToDe ? "de" : "en"}" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="${enToDe ? "Auf Deutsch schreiben …" : "Write in English …"}">${esc(session.typed)}</textarea>
          ${enToDe ? `<div class="umlauts">${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((c) => `<button type="button" data-action="ins" data-c="${c}">${c}</button>`).join("")}</div>` : ""}
        </form>` : ""}

      ${revealed ? `<div class="solution">
          ${result ? `<p class="yours"><span class="lbl">Deine Antwort</span> ${esc(session.typed)}</p>` : ""}
          <p class="answer-text ${enToDe ? "de" : "en"}" lang="${enToDe ? "de" : "en"}">${
            result
              ? result.marks.map((m) => `<span class="${m.ok ? "w-ok" : "w-miss"}">${esc(m.w)}</span>`).join(" ")
              : esc(answerText)
          }${canSpeak() ? ` <button class="iconbtn" data-action="speak-text" data-text="${esc(item.de)}" aria-label="Vorlesen">${icon("speak")}</button>` : ""}</p>
          ${result ? `<p class="verdict ${suggested}">${result.exact ? "Perfekt!" : result.score >= 0.9 ? "Fast perfekt – kleine Unterschiede." : result.score >= 0.6 ? "Gut, aber nicht ganz." : "Das war noch nicht richtig."}${result.extra.length ? ` Zu viel: <i>${esc(result.extra.join(" "))}</i>` : ""}</p>` : ""}
          ${item.plural ? `<p class="pl">Plural: ${esc(item.plural)}</p>` : ""}
          ${item.grammar.length ? `<div class="chips">${grammarChips(item.grammar)}</div>` : ""}
        </div>` : ""}
    </article>

    <div class="session-actions">
      ${revealed
        ? `<p class="rate-q">Wie gut wusstest du es?</p>
           <div class="rate">
             <button class="btn again ${suggested === "again" ? "sug" : ""}" data-action="rate" data-g="again"><b>Nicht gewusst</b><small>${next("again")}</small><kbd>1</kbd></button>
             <button class="btn ok ${suggested === "ok" ? "sug" : ""}" data-action="rate" data-g="ok"><b>Fast</b><small>${next("ok")}</small><kbd>2</kbd></button>
             <button class="btn good ${suggested === "good" ? "sug" : ""}" data-action="rate" data-g="good"><b>Gewusst</b><small>${next("good")}</small><kbd>3</kbd></button>
           </div>
           <button class="linkbtn" data-action="save-current">${state.saved[item.id] ? "★ Gespeichert" : "☆ Speichern"}</button>`
        : `<div class="row2">
             ${enToDe && !session.hinted ? `<button class="btn ghost" data-action="hint">Tipp</button>` : ""}
             <button class="btn primary grow" data-action="reveal">${typing ? "Prüfen" : "Lösung zeigen"} <kbd>Enter</kbd></button>
           </div>`}
    </div>
  </section>`;
}

function sessionAfterRender() {
  const ta = document.getElementById("answer");
  if (ta) {
    ta.focus();
    ta.setSelectionRange(ta.value.length, ta.value.length);
  }
  if (session && session.revealed && state.settings.autoplay && session.idx < session.queue.length) {
    speak(session.queue[session.idx].de);
  }
}

function viewSummary() {
  const r = session.results;
  const c = { good: 0, ok: 0, again: 0 };
  r.forEach((x) => c[x.g]++);
  const wrong = r.filter((x) => x.g !== "good").map((x) => itemById[x.id]);
  return `<section class="page summary">
    ${header("Geschafft!", "", `${r.length} Karten geübt`)}
    <div class="stats3">
      <div class="good"><b>${c.good}</b><span>gewusst</span></div>
      <div class="ok"><b>${c.ok}</b><span>fast</span></div>
      <div class="again"><b>${c.again}</b><span>nicht gewusst</span></div>
    </div>
    ${wrong.length ? `<h2>Noch einmal ansehen</h2><ul class="${listClass()}">${wrong.map((i) => itemRow(i)).join("")}</ul>` : `<p class="note">Alles gewusst – sehr gut!</p>`}
    <div class="row2">
      ${wrong.length ? `<button class="btn primary grow" data-action="redo-wrong">Diese ${wrong.length} wiederholen</button>` : ""}
      <a class="btn ghost grow" href="#/ueben">Neue Übung</a>
    </div>
  </section>`;
}

// ---------- grammar ----------
function viewGrammarList() {
  return `<section class="page">
    ${header("Grammatik", "", "Alles, was du für B1 brauchst – mit Beispielen und Mini-Test")}
    <ol class="lesson-list">
      ${GRAMMAR.map((g) => {
        const n = ITEMS.filter((i) => i.grammar.includes(g.id)).length;
        const best = state.quiz[g.id];
        return `<li><a href="#/grammatik/${g.id}">
          <span class="tl-main"><span class="tile-t">${esc(g.de)}</span><span class="tile-s">${esc(g.en)} · ${n} Sätze</span></span>
          ${best !== undefined ? `<span class="score ${best === 1 ? "full" : ""}">${Math.round(best * 100)} %</span>` : ""}
        </a></li>`;
      }).join("")}
    </ol>
  </section>`;
}

let quizState = {};
function viewLesson(id) {
  const g = grammarById[id];
  if (!g) return `<section class="page">${header("Lektion nicht gefunden", "#/grammatik")}</section>`;
  quizState = { id, answers: {} };
  const idx = GRAMMAR.indexOf(g);
  const prev = GRAMMAR[idx - 1];
  const nextL = GRAMMAR[idx + 1];
  const examples = ITEMS.filter((i) => i.kind === "g" && i.grammar.includes(id));
  const tagged = ITEMS.filter((i) => i.kind === "s" && i.grammar.includes(id));
  return `<section class="page lesson">
    ${header(g.de, "#/grammatik", esc(g.en))}
    <p class="summary-box">${esc(g.summary)}</p>
    <div class="prose">${g.body}</div>
    ${g.tables.map((t) => `<figure class="tbl"><figcaption>${esc(t.caption)}</figcaption><div class="tbl-scroll"><table>
        <thead><tr>${t.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
        <tbody>${t.rows.map((r) => `<tr>${r.map((c, k) => (k === 0 ? `<th scope="row">${esc(c)}</th>` : `<td lang="de">${esc(c)}</td>`)).join("")}</tr>`).join("")}</tbody>
      </table></div></figure>`).join("")}

    <h2>Beispiele</h2>
    ${displayToggles()}
    <ul class="${listClass()}">${examples.map((i) => itemRow(i, { chips: false })).join("")}</ul>

    ${g.mistakes.length ? `<h2>Typische Fehler</h2><ul class="mistakes">
      ${g.mistakes.map(([w, r, n]) => `<li><p class="wrong" lang="de"><span class="sr-only">Falsch: </span>${esc(w)}</p><p class="right" lang="de"><span class="sr-only">Richtig: </span>${esc(r)}</p><p class="why">${esc(n)}</p></li>`).join("")}
    </ul>` : ""}

    <h2>Mini-Test</h2>
    <ol class="quiz" id="quiz">
      ${g.quiz.map((q, qi) => `<li data-q="${qi}"><p class="qq" lang="de">${esc(q.q)}</p>
        <div class="opts">${q.o.map((o, oi) => `<button class="opt" data-action="quiz" data-q="${qi}" data-o="${oi}" lang="de">${esc(o)}</button>`).join("")}</div>
        <p class="why" hidden></p></li>`).join("")}
    </ol>
    <p class="quiz-result" id="quizresult" aria-live="polite"></p>

    ${tagged.length ? `<h2>Sätze aus den Themen (${tagged.length})</h2>
      <ul class="${listClass()}">${tagged.slice(0, 8).map((i) => itemRow(i, { chips: false })).join("")}</ul>` : ""}

    <div class="row2">
      <a class="btn primary grow" href="#/ueben?grammar=${id}&src=all">Diese Grammatik üben</a>
    </div>
    <nav class="pager">
      ${prev ? `<a href="#/grammatik/${prev.id}">‹ ${esc(prev.de.split(":")[0])}</a>` : "<span></span>"}
      ${nextL ? `<a href="#/grammatik/${nextL.id}">${esc(nextL.de.split(":")[0])} ›</a>` : ""}
    </nav>
  </section>`;
}

function answerQuiz(qi, oi) {
  const g = grammarById[quizState.id];
  if (!g || quizState.answers[qi] !== undefined) return;
  const q = g.quiz[qi];
  quizState.answers[qi] = oi;
  const li = document.querySelector(`#quiz li[data-q="${qi}"]`);
  li.querySelectorAll(".opt").forEach((b, k) => {
    b.disabled = true;
    if (k === q.a) b.classList.add("correct");
    else if (k === oi) b.classList.add("wrong");
  });
  const why = li.querySelector(".why");
  why.hidden = false;
  why.textContent = (oi === q.a ? "Richtig. " : "Leider falsch. ") + q.why;
  const answered = Object.keys(quizState.answers).length;
  if (answered === g.quiz.length) {
    const right = g.quiz.filter((qq, k) => quizState.answers[k] === qq.a).length;
    const score = right / g.quiz.length;
    state.quiz[g.id] = Math.max(state.quiz[g.id] ?? 0, score);
    save();
    document.getElementById("quizresult").textContent = `${right} von ${g.quiz.length} richtig.${score < 1 ? " Lies die Erklärung noch einmal und versuch es später wieder." : " Super!"}`;
  }
}

// ---------- saved / exam / progress / settings / more ----------
function viewSaved() {
  const items = Object.entries(state.saved)
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => itemById[id])
    .filter(Boolean);
  return `<section class="page">
    ${header("Gespeichert", "#/mehr", "Deine persönliche Lernliste")}
    ${items.length
      ? `${displayToggles()}<ul class="${listClass()}">${items.map((i) => itemRow(i)).join("")}</ul>
         <div class="sticky-cta"><a class="btn primary wide" href="#/ueben?src=saved">Gespeicherte üben (${items.length})</a></div>`
      : `<div class="empty"><p>Noch nichts gespeichert.</p><p>Tippe bei einem Satz oder Wort auf ${icon("save")}, um ihn hier zu sammeln.</p><a class="btn primary" href="#/lernen">Themen ansehen</a></div>`}
  </section>`;
}

function viewExamHub() {
  const row = (href, ic, t, s) => `<li><a href="${href}"><span class="tile-ic" aria-hidden="true">${ic}</span><span class="tl-main"><span class="tile-t">${t}</span><span class="tile-s">${s}</span></span></a></li>`;
  return `<section class="page">
    ${header("Prüfung", "", "Trainiere für telc Deutsch B1")}
    <h2>Ganze Prüfung</h2>
    <ul class="topic-list">${examList()}</ul>
    <h2>Mehr Übungen nach Prüfungsteil</h2>
    <ul class="topic-list">
      ${row("#/test", "🧩", "Sprachbausteine", `${MOCKTESTS.length} Tests, Teil 1 und 2`)}
      ${row("#/schreiben", "✉️", "Schreiben", "10 Übungen mit Musterlösung und Strategie")}
      ${row("#/lernen/sprechen1", "🗣️", "Sprechen 1", "Kontaktaufnahme")}
      ${row("#/lernen/sprechen2", "💬", "Sprechen 2", "Über ein Thema sprechen")}
      ${row("#/lernen/sprechen3", "🤝", "Sprechen 3", "Gemeinsam etwas planen")}
    </ul>
    <h2>Gut zu wissen</h2>
    <ul class="topic-list">${row("#/pruefung/info", "📝", "So läuft die Prüfung", "Aufbau, Tipps, Musterbrief")}</ul>
  </section>`;
}

function viewExam() {
  const date = new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
  return `<section class="page exam">
    ${header("telc Deutsch B1", "#/pruefung", "Aufbau der Prüfung und Tipps")}
    <p class="prose">${esc(EXAM.intro)}</p>
    <div class="parts">
      ${EXAM.parts.map((p) => `<details class="part">
        <summary><span class="tile-t">${esc(p.name)}</span><span class="tile-s">${esc(p.en)}</span></summary>
        <p>${esc(p.what)}</p>
        <ul>${p.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        ${p.grammar ? `<div class="chips">${grammarChips(p.grammar)}</div>` : ""}
        ${p.practice ? `<a class="btn ghost" href="#/lernen/${p.practice}">Redemittel lernen</a>` : ""}
        ${p.name === "Sprachbausteine" ? `<a class="btn ghost" href="#/test">Modelltests machen</a>` : ""}
      </details>`).join("")}
    </div>
    <h2>Modelltests</h2>
    <p class="muted">Übe die Sprachbausteine Teil 1 und 2 im Prüfungsformat.</p>
    <a class="btn ghost" href="#/test">Zu den Modelltests</a>
    <h2>Musterbrief</h2>
    <p class="muted">So kann eine Antwort im Teil Schreiben aussehen (halbformell).</p>
    <div class="letter" lang="de">${EXAM.letterTemplate.map((l) => (l ? `<p>${esc(l.replace("{datum}", date))}</p>` : "")).join("")}</div>
    <p class="muted small">Prüfungsformat und Termine können sich ändern. Offizielle Modelltests findest du bei <a href="${EXAM.officialUrl}" target="_blank" rel="noopener">telc.net</a>.</p>
  </section>`;
}

function viewProgress() {
  const days = [];
  for (let k = 13; k >= 0; k--) days.push(today(-k));
  const max = Math.max(1, ...days.map((d) => state.activity[d] || 0));
  const all = statsFor(ITEMS.filter((i) => i.topic));
  const boxes = [0, 0, 0, 0, 0, 0];
  Object.values(state.srs).forEach((c) => boxes[c.box]++);
  return `<section class="page">
    ${header("Fortschritt", "#/mehr")}
    <div class="stats3">
      <div><b>${streak()}</b><span>Tage in Folge</span></div>
      <div><b>${all.learned}</b><span>gelernt</span></div>
      <div><b>${dueItems().length}</b><span>fällig</span></div>
    </div>

    <h2>Letzte 14 Tage</h2>
    <div class="days" role="img" aria-label="Geübte Karten pro Tag in den letzten 14 Tagen">
      ${days.map((d) => {
        const v = state.activity[d] || 0;
        return `<div class="day" title="${d}: ${v}"><span class="v">${v || ""}</span><span class="b" style="height:${Math.round((v / max) * 100)}%"></span><span class="d">${new Date(d + "T12:00").toLocaleDateString("de-DE", { weekday: "short" }).slice(0, 2)}</span></div>`;
      }).join("")}
    </div>

    <h2>Lernkasten</h2>
    <p class="muted">Jede richtige Antwort schiebt eine Karte ein Fach weiter. Ab Fach ${LEARNED_BOX} gilt sie als gelernt.</p>
    <div class="boxes">${boxes.map((n, k) => `<div><b>${n}</b><span>Fach ${k}</span><small>${INTERVALS[k] === 0 ? "sofort" : INTERVALS[k] === 1 ? "1 Tag" : `${INTERVALS[k]} Tage`}</small></div>`).join("")}</div>

    <h2>Themen</h2>
    <ul class="prog-list">
      ${TOPICS.map((t) => {
        const st = statsFor(ITEMS.filter((i) => i.topic === t.id));
        return `<li><span>${t.icon} ${esc(t.de)}</span><span class="muted">${st.learned}/${st.total}</span>${bar(st.learned, st.total)}</li>`;
      }).join("")}
    </ul>

    <h2>Grammatik-Tests</h2>
    <ul class="prog-list">
      ${GRAMMAR.map((g) => `<li><a href="#/grammatik/${g.id}">${esc(g.de)}</a><span class="muted">${state.quiz[g.id] !== undefined ? Math.round(state.quiz[g.id] * 100) + " %" : "–"}</span>${bar(Math.round((state.quiz[g.id] || 0) * 100), 100)}</li>`).join("")}
    </ul>
  </section>`;
}

function viewSettings() {
  const s = state.settings;
  const vs = germanVoices();
  return `<section class="page">
    ${header("Einstellungen", "#/mehr")}
    <form class="settings" id="settings">
      <fieldset><legend>Darstellung</legend>
        ${["auto", "light", "dark"].map((t) => `<label class="pill"><input type="radio" name="theme" value="${t}" ${s.theme === t ? "checked" : ""}><span>${{ auto: "System", light: "Hell", dark: "Dunkel" }[t]}</span></label>`).join("")}
      </fieldset>
      <label class="switch"><input type="checkbox" data-setting="showEn" ${s.showEn ? "checked" : ""}><span>Englische Übersetzung in Listen zeigen</span></label>
      <label class="switch"><input type="checkbox" data-setting="hideDe" ${s.hideDe ? "checked" : ""}><span>Deutsch in Listen verstecken (nur Englisch zeigen)</span></label>
      <label class="switch"><input type="checkbox" data-setting="autoplay" ${s.autoplay ? "checked" : ""}><span>Lösung beim Üben automatisch vorlesen</span></label>
      <label class="field">Tagesziel (Karten)
        <input type="number" name="goal" min="5" max="200" step="5" value="${s.goal}">
      </label>
      <label class="field">Sprechtempo <output id="rateout">${s.rate.toFixed(1)}×</output>
        <input type="range" name="rate" min="0.6" max="1.2" step="0.1" value="${s.rate}">
      </label>
      ${canSpeak() ? `<label class="field">Stimme
        <select name="voice"><option value="">Automatisch</option>${vs.map((v) => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === s.voice ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select>
        ${vs.length ? "" : `<small class="muted">Keine deutsche Stimme gefunden. Installiere eine deutsche Stimme in den Systemeinstellungen deines Geräts.</small>`}
      </label>
      <button type="button" class="btn ghost" data-action="speak-text" data-text="Guten Tag! Ich lerne Deutsch für die B1-Prüfung.">Stimme testen</button>` : `<p class="muted">Dein Browser unterstützt keine Sprachausgabe.</p>`}
    </form>

    <h2>Daten</h2>
    <p class="muted">Dein Fortschritt wird nur auf diesem Gerät gespeichert. Mit einem Backup kannst du ihn auf ein anderes Gerät übertragen.</p>
    <div class="row2 wrap">
      <button class="btn ghost" data-action="export">Backup herunterladen</button>
      <label class="btn ghost">Backup laden<input type="file" accept="application/json,.json" id="importfile" hidden></label>
      <button class="btn danger" data-action="reset">Fortschritt löschen</button>
    </div>
  </section>`;
}

function viewMore() {
  const links = [
    ["#/gespeichert", "⭐", "Gespeichert", `${Object.keys(state.saved).length} Sätze und Wörter`],
    ["#/fortschritt", "📈", "Fortschritt", "Serie, Lernkasten, Themen"],
    ["#/einstellungen", "⚙️", "Einstellungen", "Anzeige, Stimme, Backup"],
  ];
  return `<section class="page">
    ${header("Mehr", "")}
    <ul class="topic-list">
      ${links.map(([h, ic, t, s]) => `<li><a href="${h}"><span class="tile-ic" aria-hidden="true">${ic}</span><span class="tl-main"><span class="tile-t">${t}</span><span class="tile-s">${s}</span></span></a></li>`).join("")}
    </ul>
    <p class="muted small about">Inhalt: ${ITEMS.filter((i) => i.kind === "s").length} Sätze, ${ITEMS.filter((i) => i.kind === "w").length} Wörter, ${GRAMMAR.length} Grammatik-Lektionen. Kein Login – alles bleibt auf deinem Gerät.</p>
  </section>`;
}

// ---------- mock tests (Sprachbausteine) ----------
const MOCK_MINUTES = 20; // suggested time for Teil 1 + 2
const POINTS_PER_ITEM = 1.5; // 20 items = 30 points
let mockState = null;
let mockTimer;

function viewMockList() {
  return `<section class="page">
    ${header("Modelltests", "#/pruefung", "Sprachbausteine Teil 1 und 2 im telc-B1-Format")}
    <p class="note">Eigene Übungstexte im Format der Prüfung – keine echten Prüfungsaufgaben. Teil 1: 10 Lücken mit a, b, c. Teil 2: 10 Lücken, 15 Wörter, 5 Wörter bleiben übrig.</p>
    <ul class="topic-list">
      ${MOCKTESTS.map((t) => {
        const r = state.mock[t.id];
        return `<li><a href="#/test/${t.id}">
          <span class="tile-ic" aria-hidden="true">🧩</span>
          <span class="tl-main"><span class="tile-t">${esc(t.title)}</span><span class="tile-s">${esc(t.teil1.title.replace("Teil 1 – ", ""))} · ${esc(t.teil2.title.replace("Teil 2 – ", ""))}</span></span>
          ${r ? `<span class="score ${r.best >= 18 ? "full" : ""}">${fmtPts(r.best)} / 30</span>` : ""}
        </a></li>`;
      }).join("")}
    </ul>
    <p class="muted small about">Bestanden ist die schriftliche Prüfung ab 60 % der Gesamtpunkte. Für die Sprachbausteine allein heißt das als Orientierung: mindestens 18 von 30 Punkten.</p>
  </section>`;
}

const fmtPts = (p) => String(p).replace(".", ",");

function gapControl(test, part, gap) {
  const chosen = mockState.answers[gap.n];
  const checked = mockState.checked;
  let ok = false;
  let right = "";
  if (part === 1) {
    right = gap.o[gap.a];
    ok = chosen === String(gap.a);
  } else {
    right = gap.a;
    ok = chosen === gap.a;
  }
  const cls = checked ? (ok ? "ok" : "bad") : chosen !== undefined ? "filled" : "";
  const options =
    part === 1
      ? gap.o.map((o, i) => `<option value="${i}" ${chosen === String(i) ? "selected" : ""}>${"abc"[i]}) ${esc(o)}</option>`).join("")
      : test.teil2.words.map((w) => `<option value="${esc(w)}" ${chosen === w ? "selected" : ""}>${esc(w)}</option>`).join("");
  return `<span class="gapwrap"><select class="gap ${cls}" data-gap="${gap.n}" aria-label="Lücke ${gap.n}" ${checked ? "disabled" : ""}>
      <option value="">${gap.n} …</option>${options}
    </select>${checked && !ok ? `<span class="fix" lang="de"><span class="sr-only">Richtig: </span>${esc(right)}</span>` : ""}</span>`;
}

function mockText(test, part) {
  const t = part === 1 ? test.teil1 : test.teil2;
  const byN = Object.fromEntries(t.gaps.map((g) => [g.n, g]));
  return t.text
    .split(/\n{2,}/)
    .map((para) => {
      const html = esc(para)
        .replace(/\n/g, "<br>")
        .replace(/\{(\d+)\}/g, (_, n) => gapControl(test, part, byN[n]));
      return `<p>${html}</p>`;
    })
    .join("");
}

function mockExplanations(test, part) {
  const t = part === 1 ? test.teil1 : test.teil2;
  return `<ol class="explain" start="${t.gaps[0].n}">
    ${t.gaps.map((g) => {
      const chosen = mockState.answers[g.n];
      const right = part === 1 ? `${"abc"[g.a]}) ${g.o[g.a]}` : g.a;
      const ok = part === 1 ? chosen === String(g.a) : chosen === g.a;
      const yours = chosen === undefined ? "keine Antwort" : part === 1 ? `${"abc"[Number(chosen)]}) ${g.o[Number(chosen)]}` : chosen;
      return `<li class="${ok ? "ok" : "bad"}">
        <p><b lang="de">${esc(right)}</b>${ok ? ` <span class="tag ok">richtig</span>` : ` <span class="tag bad">deine Antwort: ${esc(yours)}</span>`}</p>
        <p class="why">${esc(g.why)}${g.g && grammarById[g.g] ? ` <a href="#/grammatik/${g.g}">${esc(grammarById[g.g].de.split(":")[0])} wiederholen</a>` : ""}</p>
      </li>`;
    }).join("")}
  </ol>`;
}

function viewMock(id) {
  const test = mockById[id];
  if (!test) return `<section class="page">${header("Test nicht gefunden", "#/test")}</section>`;
  if (!mockState || mockState.id !== id) mockState = { id, answers: {}, checked: false, start: Date.now(), elapsed: 0 };
  const total = test.teil1.gaps.length + test.teil2.gaps.length;
  const answered = Object.keys(mockState.answers).length;
  const r = state.mock[id];
  let result = "";
  if (mockState.checked) {
    const right = [...test.teil1.gaps.map((g) => mockState.answers[g.n] === String(g.a)), ...test.teil2.gaps.map((g) => mockState.answers[g.n] === g.a)].filter(Boolean).length;
    const pts = right * POINTS_PER_ITEM;
    const t1 = test.teil1.gaps.filter((g) => mockState.answers[g.n] === String(g.a)).length;
    const t2 = test.teil2.gaps.filter((g) => mockState.answers[g.n] === g.a).length;
    const mins = Math.max(1, Math.round(mockState.elapsed / 60000));
    result = `<div class="today card-paper result" id="result">
      <div class="today-main">
        <p class="big">${fmtPts(pts)} <span>von 30 Punkten</span></p>
        <p class="muted">Teil 1: ${t1}/10 · Teil 2: ${t2}/10 · ${mins} Min.</p>
        ${bar(pts, 30)}
        <p class="verdict ${pts >= 18 ? "good" : "again"}">${pts >= 24 ? "Sehr gut – prüfungsreif!" : pts >= 18 ? "Bestanden-Niveau. Schau dir die Fehler unten an." : "Noch unter 60 %. Lies die Erklärungen und wiederhole die Grammatik."}</p>
      </div>
      <button class="btn ghost" data-action="mock-reset">Nochmal</button>
    </div>`;
  }
  return `<section class="page mock">
    ${header(test.title, "#/test", "Sprachbausteine · Teil 1 und 2")}
    ${result}
    ${!mockState.checked ? `<div class="mockbar">
      <span>⏱ <b id="mocktime">0:00</b> <span class="muted">/ ca. ${MOCK_MINUTES} Min.</span></span>
      <span><b id="mockcount">${answered}</b>/${total} beantwortet</span>
    </div>` : ""}
    ${r && !mockState.checked ? `<p class="muted small">Bisher bestes Ergebnis: ${fmtPts(r.best)} von 30 Punkten</p>` : ""}

    <h2>${esc(test.teil1.title)}</h2>
    <p class="muted">Lesen Sie den Text und entscheiden Sie, welches Wort (a, b oder c) in die Lücken 21–30 passt.</p>
    <div class="exam-text letter" lang="de">${mockText(test, 1)}</div>
    ${mockState.checked ? `<h3>Lösungen Teil 1</h3>${mockExplanations(test, 1)}` : ""}

    <h2>${esc(test.teil2.title)}</h2>
    <p class="muted">Lesen Sie den Text und entscheiden Sie, welches Wort aus dem Kasten in die Lücken 31–40 passt. Sie können jedes Wort nur einmal verwenden. Nicht alle Wörter passen in den Text.</p>
    <div class="wordbank" id="wordbank" lang="de">${test.teil2.words.map((w) => `<span class="w" data-w="${esc(w)}">${esc(w)}</span>`).join("")}</div>
    <div class="exam-text" lang="de">${mockText(test, 2)}</div>
    ${mockState.checked ? `<h3>Lösungen Teil 2</h3>${mockExplanations(test, 2)}` : ""}

    ${mockState.checked
      ? `<div class="row2"><button class="btn primary grow" data-action="mock-reset">Test wiederholen</button><a class="btn ghost grow" href="#/test">Anderer Test</a></div>`
      : `<div class="sticky-cta"><button class="btn primary wide" data-action="mock-check">Auswerten</button></div>`}
  </section>`;
}

function refreshMockBank() {
  const used = new Set(Object.values(mockState.answers));
  document.querySelectorAll("#wordbank .w").forEach((el) => el.classList.toggle("used", used.has(el.dataset.w)));
  const c = document.getElementById("mockcount");
  if (c) c.textContent = Object.keys(mockState.answers).length;
}

function startMockTimer() {
  if (!mockState || mockState.checked) return;
  refreshMockBank();
  const tick = () => {
    const el = document.getElementById("mocktime");
    if (!el) return clearInterval(mockTimer);
    const s = Math.floor((Date.now() - mockState.start) / 1000);
    el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    el.classList.toggle("over", s > MOCK_MINUTES * 60);
  };
  tick();
  mockTimer = setInterval(tick, 1000);
}

function checkMock() {
  const test = mockById[mockState.id];
  const total = test.teil1.gaps.length + test.teil2.gaps.length;
  const open = total - Object.keys(mockState.answers).length;
  if (open > 0 && !confirm(`Noch ${open} Lücken offen. Trotzdem auswerten?`)) return;
  mockState.checked = true;
  mockState.elapsed = Date.now() - mockState.start;
  const right = [...test.teil1.gaps.map((g) => mockState.answers[g.n] === String(g.a)), ...test.teil2.gaps.map((g) => mockState.answers[g.n] === g.a)].filter(Boolean).length;
  const pts = right * POINTS_PER_ITEM;
  const prev = state.mock[test.id];
  state.mock[test.id] = { best: Math.max(prev?.best ?? 0, pts), last: pts, date: today() };
  state.activity[today()] = (state.activity[today()] || 0) + 1;
  save();
  route();
  document.getElementById("result")?.scrollIntoView({ block: "start" });
}

// ---------- events ----------
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  const row = el.closest(".row");
  const id = row?.dataset.id;
  switch (action) {
    case "speak":
      speak(itemById[id].de);
      break;
    case "speak-text":
      speak(el.dataset.text);
      break;
    case "save": {
      const on = toggleSaved(id);
      row.classList.toggle("is-saved", on);
      el.classList.toggle("on", on);
      el.setAttribute("aria-pressed", on);
      el.setAttribute("aria-label", on ? "Gespeichert" : "Speichern");
      toast(on ? "Gespeichert" : "Aus der Liste entfernt");
      break;
    }
    case "peek":
      row.classList.toggle("peek");
      break;
    case "reveal":
      doReveal();
      break;
    case "hint":
      session.hinted = true;
      keepTyped();
      route();
      break;
    case "rate":
      doRate(el.dataset.g);
      break;
    case "save-current": {
      const it = session.queue[session.idx];
      const on = toggleSaved(it.id);
      el.textContent = on ? "★ Gespeichert" : "☆ Speichern";
      toast(on ? "Gespeichert" : "Aus der Liste entfernt");
      break;
    }
    case "ins": {
      const ta = document.getElementById("answer");
      const pos = ta.selectionStart;
      ta.value = ta.value.slice(0, pos) + el.dataset.c + ta.value.slice(ta.selectionEnd);
      ta.focus();
      ta.setSelectionRange(pos + 1, pos + 1);
      break;
    }
    case "redo-wrong": {
      const wrong = session.results.filter((x) => x.g !== "good").map((x) => itemById[x.id]);
      startSession(session.cfg, wrong);
      break;
    }
    case "mock-check":
      checkMock();
      break;
    case "mock-reset":
      mockState = null;
      route();
      window.scrollTo(0, 0);
      break;
    case "quiz":
      answerQuiz(Number(el.dataset.q), Number(el.dataset.o));
      break;
    case "export": {
      const blob = new Blob([exportData()], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `b1-lernen-backup-${today()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      break;
    }
    case "reset":
      if (confirm("Wirklich den ganzen Fortschritt und alle gespeicherten Sätze, Texte und Prüfungsergebnisse löschen?")) {
        resetProgress();
        toast("Fortschritt gelöscht");
        setTimeout(() => location.reload(), 600);
      }
      break;
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.closest?.(".row-text")) {
    e.preventDefault();
    e.target.closest(".row").classList.toggle("peek");
    return;
  }
  if (!document.body.classList.contains("in-session") || !session || session.idx >= session.queue.length) return;
  const inText = e.target.tagName === "TEXTAREA";
  if (!session.revealed && e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    doReveal();
  } else if (session.revealed && !inText && ["1", "2", "3"].includes(e.key)) {
    doRate({ 1: "again", 2: "ok", 3: "good" }[e.key]);
  }
});

function keepTyped() {
  const ta = document.getElementById("answer");
  if (ta) session.typed = ta.value;
}
function doReveal() {
  keepTyped();
  session.revealed = true;
  route();
}
function doRate(g) {
  const item = session.queue[session.idx];
  rate(item.id, g);
  session.results.push({ id: item.id, g });
  session.idx++;
  session.revealed = false;
  session.typed = "";
  session.hinted = false;
  route();
  window.scrollTo(0, 0);
}

document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.dataset.setting) {
    state.settings[t.dataset.setting] = t.checked;
    save();
    if (t.closest("#settings")) return;
    const y = window.scrollY;
    route();
    window.scrollTo(0, y);
    return;
  }
  if (t.dataset.action === "topic-gram") {
    location.hash = `#/lernen/${t.dataset.topic}${t.value ? `?g=${t.value}` : ""}`;
    return;
  }
  if (t.classList.contains("gap") && mockState) {
    const n = Number(t.dataset.gap);
    if (t.value === "") delete mockState.answers[n];
    else mockState.answers[n] = t.value;
    t.classList.toggle("filled", t.value !== "");
    refreshMockBank();
    return;
  }
  if (t.closest("#setup")) {
    updateSetupCount();
    return;
  }
  if (t.id === "importfile" && t.files[0]) {
    t.files[0].text().then((txt) => {
      try {
        importData(txt);
        toast("Backup geladen");
        setTimeout(() => location.reload(), 600);
      } catch (err) {
        toast(err.message || "Die Datei konnte nicht gelesen werden.");
      }
    });
    return;
  }
  const f = t.closest("#settings");
  if (f) {
    const s = state.settings;
    if (t.name === "theme") { s.theme = t.value; applyTheme(); }
    if (t.name === "goal") s.goal = Math.max(5, Math.min(200, Number(t.value) || 20));
    if (t.name === "voice") s.voice = t.value;
    if (t.name === "rate") s.rate = Number(t.value);
    save();
  }
});

document.addEventListener("input", (e) => {
  if (e.target.name === "rate") document.getElementById("rateout").textContent = Number(e.target.value).toFixed(1) + "×";
});

document.addEventListener("submit", (e) => {
  if (e.target.id === "setup") {
    e.preventDefault();
    readSetup();
    if (setupPool(setup).length) startSession(setup);
  }
  if (e.target.id === "answerform") {
    e.preventDefault();
    doReveal();
  }
});

// ---------- start ----------
route();
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("/sw.js").catch(() => {});
}
