// Schreiben module (telc B1 Schriftlicher Ausdruck): self-contained add-on.
// Routes: #/schreiben · #/schreiben/guide · #/schreiben/<id>/<a|b>
import { WRITING, WRITING_GUIDE as G, CONNECTORS } from "../data/writing.js";

const KEY = "b1-schreiben-v1";
const ROUTE = "#/schreiben";
const PEN = '<path d="M4 20h4L19 9l-4-4L4 16z" fill="none"/><path d="M13.5 6.5l4 4" fill="none"/>';

const store = (() => {
  let s = { drafts: {}, best: {}, done: {} };
  try { s = Object.assign(s, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {}
  return {
    get: () => s,
    save() { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} },
  };
})();

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nl = (t) => esc(t).replace(/\n/g, "<br>");
const LP_COL = ["", "lp1", "lp2", "lp3", "lp4"];

// ---------- container ----------
const $view = document.getElementById("view");
const $root = document.createElement("main");
$root.id = "schreiben";
$root.className = "sw-root";
$root.tabIndex = -1;
$root.hidden = true;
$view.after($root);

let timer = null;
const isMine = () => location.hash.startsWith(ROUTE);

function show() {
  if (!isMine()) {
    if (!$root.hidden) { $root.hidden = true; $view.hidden = false; stopTimer(); }
    markNav();
    return;
  }
  $view.hidden = true;
  $root.hidden = false;
  const parts = location.hash.slice(2).split("/"); // ["schreiben", ...]
  stopTimer();
  if (parts[1] === "guide") renderGuide();
  else if (parts[1] && parts[2]) renderTask(+parts[1], parts[2]);
  else renderList();
  markNav();
  window.scrollTo(0, 0);
}

// ---------- nav entry (cloned from the app's own nav so it matches) ----------
const $nav = document.getElementById("nav");
function markNav() {
  const mine = $nav.querySelector("[data-schreiben]");
  if (!mine) return;
  if (isMine()) {
    $nav.querySelectorAll("a").forEach((a) => {
      if (a === mine) return;
      a.removeAttribute("aria-current");
      a.classList.remove("active", "is-active", "on", "current");
    });
    mine.setAttribute("aria-current", "page");
  } else {
    mine.removeAttribute("aria-current");
    mine.classList.remove("active", "is-active", "on", "current");
  }
}
function ensureNav() {
  if ($nav.querySelector("[data-schreiben]")) return markNav();
  const links = [...$nav.querySelectorAll('a[href^="#/"]')];
  if (!links.length) return;
  const tpl = links.find((a) => /test|exam|pruef|prüf/i.test(a.getAttribute("href"))) || links[links.length - 1];
  const a = tpl.cloneNode(true);
  a.dataset.schreiben = "1";
  a.href = ROUTE;
  a.removeAttribute("aria-current");
  a.classList.remove("active", "is-active", "on", "current");
  const svg = a.querySelector("svg");
  if (svg) svg.innerHTML = PEN;
  // replace the label text (deepest non-empty text node)
  const walker = document.createTreeWalker(a, NodeFilter.SHOW_TEXT);
  let last = null;
  while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) last = walker.currentNode;
  if (last) last.nodeValue = "Schreiben";
  else a.append("Schreiben");
  a.setAttribute("aria-label", "Schreiben");
  a.title = "Schreiben – telc B1";
  tpl.after(a);
  markNav();
}
new MutationObserver(() => ensureNav()).observe($nav, { childList: true, subtree: true });
ensureNav();

// ---------- list ----------
function renderList() {
  const s = store.get();
  const done = (k) => s.best[k] != null ? `<span class="sw-badge">${s.best[k]}/45</span>` : "";
  $root.innerHTML = `
  <div class="sw-wrap">
    <header class="sw-head">
      <p class="sw-kicker">telc Deutsch B1 · Schriftlicher Ausdruck</p>
      <h1>Schreiben</h1>
      <p class="sw-lead">10 mock writing exams in the real format: each one has <b>Aufgabe A</b> (personal letter) and <b>Aufgabe B</b> (semi-formal letter). In the exam you pick one – here you can practise both. 30 minutes, 4 Leitpunkte, 45 points.</p>
    </header>
    <a class="sw-guide-card" href="${ROUTE}/guide">
      <span class="sw-guide-ic"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="1.8" fill="currentColor">${PEN}</svg></span>
      <span><b>Strategie: so holst du die Punkte</b><br><small>How the 45 points are given, the fixed letter frame, phrases for every Leitpunkt, final checklist</small></span>
    </a>
    <ol class="sw-list">
      ${WRITING.map((m) => `
      <li class="sw-item">
        <div class="sw-item-top"><span class="sw-num">${m.id}</span><span class="sw-title">${esc(m.title)}</span></div>
        <div class="sw-item-btns">
          <a class="sw-btn" href="${ROUTE}/${m.id}/a"><span>A · persönlich</span>${done(m.id + "a")}</a>
          <a class="sw-btn" href="${ROUTE}/${m.id}/b"><span>B · halbformell</span>${done(m.id + "b")}</a>
        </div>
      </li>`).join("")}
    </ol>
    <p class="sw-note">Original practice tasks written in the telc B1 format – not copies of real exam papers. Drafts and scores are saved on this device.</p>
  </div>`;
}

// ---------- guide ----------
function renderGuide() {
  const frame = (rows) => rows.map((r) => `<tr><td class="de">${esc(r.de)}</td><td>${esc(r.en)}</td></tr>`).join("");
  $root.innerHTML = `
  <div class="sw-wrap">
    <a class="sw-back" href="${ROUTE}">‹ Schreiben</a>
    <h1>Strategie für den Schreibteil</h1>

    <section class="sw-card">
      <h2>The format</h2>
      <dl class="sw-dl">${G.format.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
    </section>

    <section class="sw-card">
      <h2>How you are marked</h2>
      ${G.criteria.map((c) => `<div class="sw-crit"><b>${esc(c.name)}</b><p>${esc(c.en)}</p><small>${esc(c.scale)}</small></div>`).join("")}
      <p class="sw-hint">${esc(G.points)}</p>
      <table class="sw-table"><thead><tr><th>Grade</th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead>
      <tbody><tr><td>Points per criterion</td><td>15</td><td>9</td><td>3</td><td>0</td></tr></tbody></table>
    </section>

    <section class="sw-card">
      <h2>8 rules to “hack” the format</h2>
      <ol class="sw-hacks">${G.hacks.map((h) => `<li><b>${esc(h.t)}</b><p>${esc(h.d)}</p></li>`).join("")}</ol>
    </section>

    <section class="sw-card">
      <h2>Fixed frame · persönlicher Brief (du)</h2>
      <table class="sw-table sw-frame">${frame(G.frame.personal)}</table>
      <h2>Fixed frame · halbformeller Brief (Sie)</h2>
      <table class="sw-table sw-frame">${frame(G.frame.formal)}</table>
    </section>

    <section class="sw-card">
      <h2>Redemittel – phrases for every Leitpunkt</h2>
      ${G.phrases.map((p) => `
        <details class="sw-det"><summary>${esc(p.fn)}</summary>
          <ul class="sw-phr">${p.items.map(([de, en]) => `<li><span class="de">${esc(de)}</span><span class="en">${esc(en)}</span></li>`).join("")}</ul>
        </details>`).join("")}
    </section>

    <section class="sw-card">
      <h2>Last 5 minutes: grammar check</h2>
      <ul class="sw-check-list">${G.check.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
    </section>
    <a class="sw-btn sw-primary" href="${ROUTE}/1/a">Start with Mock 1 ›</a>
  </div>`;
}

// ---------- task ----------
function analyse(text, kind) {
  const t = text.trim();
  const words = t ? t.split(/\s+/).filter((w) => /[A-Za-zÄÖÜäöüß0-9]/.test(w)).length : 0;
  const lower = " " + t.toLowerCase().replace(/[.,!?;:()„“"–-]/g, " ") + " ";
  const used = CONNECTORS.filter((c) => lower.includes(" " + c + " "));
  const lines = t.split(/\n/).map((l) => l.trim()).filter(Boolean);
  const checks = [
    { ok: /\d{1,2}\.\s?\d{1,2}\.\s?\d{2,4}|\d{1,2}\.\s?(januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember)/i.test(t), de: "Datum", en: "Date at the top" },
    { ok: kind === "formal" ? /sehr geehrte/i.test(t) : /^(liebe|lieber|hallo|hi)\b/im.test(t), de: "Anrede", en: kind === "formal" ? "Sehr geehrte/r …," : "Liebe/r … / Hallo …," },
    { ok: kind === "formal" ? /mit freundlichen grüßen/i.test(t) : /(grüße|grüßen|bis bald|tschüss)/i.test(t), de: "Gruß", en: kind === "formal" ? "Mit freundlichen Grüßen" : "Liebe/Viele Grüße" },
    { ok: used.length >= 4, de: "Konnektoren", en: `${used.length} connectors (aim for 4+)` },
    { ok: words >= 100, de: "Länge", en: `${words} words (aim for 120–150)` },
  ];
  if (kind === "formal") checks.splice(1, 0, { ok: /^betreff/im.test(t), de: "Betreff", en: "Subject line (recommended)" });
  const warn = [];
  if (kind === "formal" && /\b(du|dich|dir|dein|deine|deinen|deinem|deiner)\b/i.test(t)) warn.push("You used du/dich/dir/dein in a formal letter – use Sie/Ihnen/Ihr.");
  if (kind === "personal" && /\b(Ihnen|Sehr geehrte)\b/.test(t)) warn.push("Formal words (Ihnen / Sehr geehrte) in a personal letter – stay with du.");
  if (kind === "formal" && /\bihnen\b/.test(t)) warn.push("Formal 'Ihnen' must be written with a capital I.");
  if (lines.length && lines.length < 5) warn.push("Use line breaks: date, greeting, paragraphs and closing on separate lines.");
  return { words, used, checks, warn };
}

function grade(n) { return n >= 4 ? 15 : n === 3 ? 9 : n === 2 ? 3 : 0; }

function renderTask(id, ab) {
  const mock = WRITING.find((m) => m.id === id);
  const task = mock && mock[ab];
  if (!task) return renderList();
  const key = id + ab;
  const s = store.get();
  const formal = task.kind === "formal";
  const other = ab === "a" ? "b" : "a";
  const next = WRITING.find((m) => m.id === id + 1);

  $root.innerHTML = `
  <div class="sw-wrap">
    <a class="sw-back" href="${ROUTE}">‹ Schreiben</a>
    <p class="sw-kicker">Mock ${id} · Aufgabe ${ab.toUpperCase()} · ${formal ? "halbformeller Brief (Sie)" : "persönlicher Brief (du)"}</p>
    <h1>${esc(mock.title)}</h1>
    <div class="sw-switch"><a href="${ROUTE}/${id}/a" class="${ab === "a" ? "on" : ""}">Aufgabe A</a><a href="${ROUTE}/${id}/b" class="${ab === "b" ? "on" : ""}">Aufgabe B</a></div>

    <section class="sw-card">
      <p class="sw-sit">${esc(task.sit_de)}</p>
      <p class="sw-en">${esc(task.sit_en)}</p>
      <div class="sw-input de">${nl(task.input_de)}</div>
      <details class="sw-det"><summary>English translation</summary><div class="sw-input sw-en">${nl(task.input_en)}</div></details>
      <p class="sw-instr">Schreiben Sie ${formal ? "einen Brief" : "eine Antwort"}. Schreiben Sie etwas zu <b>allen vier Punkten</b>. Überlegen Sie sich eine passende Reihenfolge, eine Einleitung und einen Schluss. Vergessen Sie nicht Datum, Anrede und Gruß.</p>
      <ol class="sw-lp">${task.lp.map((p, i) => `<li class="${LP_COL[i + 1]}"><span class="de">${esc(p.de)}</span><span class="en">${esc(p.en)}</span></li>`).join("")}</ol>
      <p class="sw-trap"><b>Exam trap:</b> ${esc(task.trap)}</p>
    </section>

    <section class="sw-card">
      <div class="sw-bar">
        <button class="sw-btn" id="sw-timer" type="button">▶ 30:00</button>
        <span id="sw-count" class="sw-count">0 Wörter</span>
      </div>
      <textarea id="sw-text" class="sw-text" lang="de" spellcheck="false" placeholder="${formal ? "Leipzig, 13.10.2026\nBetreff: …\n\nSehr geehrte Damen und Herren,\n…" : "Leipzig, 13.10.2026\n\nLiebe/r …,\n…"}">${esc(s.drafts[key] || "")}</textarea>
      <div class="sw-umlaut" aria-label="Sonderzeichen">${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü", "„", "“"].map((c) => `<button type="button" data-ch="${c}">${c}</button>`).join("")}</div>
      <ul id="sw-live" class="sw-live"></ul>
      <button class="sw-btn sw-primary" id="sw-check" type="button">Fertig – bewerten</button>
    </section>

    <section class="sw-card" id="sw-eval" hidden>
      <h2>Self-assessment (like the examiner)</h2>
      <p class="sw-en">Tick honestly. Compare with the model answer below if unsure.</p>
      <fieldset class="sw-fs"><legend>I · Leitpunkte – which points did you cover with at least 2 clear sentences?</legend>
        ${task.lp.map((p, i) => `<label class="${LP_COL[i + 1]}"><input type="checkbox" name="lp" value="${i}"> ${i + 1}. ${esc(p.de)}</label>`).join("")}
      </fieldset>
      <fieldset class="sw-fs"><legend>II · Kommunikative Gestaltung</legend>
        ${["Datum, Anrede und Gruß sind da", "Einleitung (Dank/Bezug) und Schlusssatz", formal ? "Durchgehend Sie / Ihnen / Ihr" : "Durchgehend du / dir / dein", "Logische Reihenfolge mit Absätzen", "Mindestens 4 Konnektoren (weil, deshalb …)"].map((t) => `<label><input type="checkbox" name="k2"> ${esc(t)}</label>`).join("")}
      </fieldset>
      <fieldset class="sw-fs"><legend>III · Formale Richtigkeit – after checking verb position, cases and spelling:</legend>
        <label><input type="radio" name="k3" value="15"> Hardly any errors, text easy to understand (A)</label>
        <label><input type="radio" name="k3" value="9" checked> Some errors, but they don't disturb understanding (B)</label>
        <label><input type="radio" name="k3" value="3"> Many errors, reader must guess sometimes (C)</label>
        <label><input type="radio" name="k3" value="0"> Text mostly not understandable (D)</label>
      </fieldset>
      <div class="sw-score" id="sw-score"></div>
    </section>

    <section class="sw-card">
      <details class="sw-det sw-model" id="sw-modeldet"><summary><b>Musterlösung</b> with English & grammar notes</summary>
        <div class="sw-bar"><label class="sw-tog"><input type="checkbox" id="sw-showen" checked> English</label><label class="sw-tog"><input type="checkbox" id="sw-showg" checked> Grammar notes</label></div>
        <div class="sw-legend">${task.lp.map((p, i) => `<span class="${LP_COL[i + 1]}">${i + 1}</span>`).join("")} = Leitpunkt covered by that sentence</div>
        <div class="sw-letter" id="sw-letter">
          ${task.model.map((m) => `
            <div class="sw-line ${m.lp ? LP_COL[m.lp] : ""}">
              ${m.lp ? `<span class="sw-tag">${m.lp}</span>` : ""}
              <p class="de">${esc(m.de)}</p>
              <p class="en">${esc(m.en)}</p>
              ${m.g ? `<p class="g">✎ ${esc(m.g)}</p>` : ""}
            </div>`).join("")}
        </div>
        <p class="sw-en">Model length: ${task.model.map((m) => m.de).join(" ").split(/\s+/).length} words.</p>
      </details>
    </section>

    <nav class="sw-pager">
      <a class="sw-btn" href="${ROUTE}/${id}/${other}">Aufgabe ${other.toUpperCase()}</a>
      ${next ? `<a class="sw-btn sw-primary" href="${ROUTE}/${next.id}/a">Mock ${next.id} ›</a>` : `<a class="sw-btn" href="${ROUTE}/guide">Strategie</a>`}
    </nav>
  </div>`;

  const $t = $root.querySelector("#sw-text");
  const $count = $root.querySelector("#sw-count");
  const $live = $root.querySelector("#sw-live");
  const update = () => {
    const a = analyse($t.value, task.kind);
    $count.textContent = `${a.words} Wörter`;
    $live.innerHTML = a.checks.map((c) => `<li class="${c.ok ? "ok" : ""}"><span>${c.ok ? "✓" : "○"}</span> <b>${esc(c.de)}</b> · ${esc(c.en)}</li>`).join("")
      + a.warn.map((w) => `<li class="warn"><span>!</span> ${esc(w)}</li>`).join("");
    s.drafts[key] = $t.value; store.save();
  };
  $t.addEventListener("input", update);
  update();

  $root.querySelectorAll(".sw-umlaut button").forEach((b) => b.addEventListener("click", () => {
    const ch = b.dataset.ch, st = $t.selectionStart, en = $t.selectionEnd;
    $t.setRangeText(ch, st, en, "end"); $t.focus(); update();
  }));

  // timer
  const $tb = $root.querySelector("#sw-timer");
  let left = 30 * 60;
  const fmt = (n) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
  $tb.addEventListener("click", () => {
    if (timer) { stopTimer(); $tb.textContent = "▶ " + fmt(left); return; }
    $tb.textContent = "⏸ " + fmt(left);
    timer = setInterval(() => {
      left--; $tb.textContent = "⏸ " + fmt(Math.max(left, 0));
      if (left === 25 * 60) $tb.title = "Plan done? Start writing.";
      if (left <= 5 * 60) $tb.classList.add("sw-late");
      if (left <= 0) { stopTimer(); $tb.textContent = "Zeit ist um!"; }
    }, 1000);
  });

  // evaluation
  const $eval = $root.querySelector("#sw-eval");
  const $score = $root.querySelector("#sw-score");
  const calc = () => {
    const lp = $eval.querySelectorAll('input[name="lp"]:checked').length;
    const k2n = $eval.querySelectorAll('input[name="k2"]:checked').length;
    const k1 = grade(lp);
    const k2 = k2n >= 5 ? 15 : k2n >= 4 ? 9 : k2n >= 2 ? 3 : 0;
    const k3 = +($eval.querySelector('input[name="k3"]:checked')?.value || 0);
    const total = k1 + k2 + k3;
    const tips = [];
    if (lp < 4) tips.push(`Missing Leitpunkt${4 - lp > 1 ? "e" : ""} → write 2 sentences for each missing point. That alone is worth up to ${15 - k1} points.`);
    if (k2 < 15) tips.push("Use the fixed frame from the strategy page – date, greeting, thank-you sentence, closing sentence, Gruß.");
    if (k3 < 15) tips.push("Re-read every sentence once only for the verb: position 2 or at the end?");
    $score.innerHTML = `
      <div class="sw-total"><span>${total}</span>/45</div>
      <div class="sw-parts"><span>I: ${k1}</span><span>II: ${k2}</span><span>III: ${k3}</span></div>
      ${tips.length ? `<ul>${tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "<p>Top score. Now try the other Aufgabe!</p>"}`;
    if (s.best[key] == null || total > s.best[key]) { s.best[key] = total; store.save(); }
  };
  $root.querySelector("#sw-check").addEventListener("click", () => {
    stopTimer();
    $eval.hidden = false;
    calc();
    $eval.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $eval.addEventListener("change", calc);

  const $letter = $root.querySelector("#sw-letter");
  $root.querySelector("#sw-showen").addEventListener("change", (e) => $letter.classList.toggle("no-en", !e.target.checked));
  $root.querySelector("#sw-showg").addEventListener("change", (e) => $letter.classList.toggle("no-g", !e.target.checked));
}

function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

// ---------- routing ----------
// app.js renders into #view on every hash change; we simply take over the screen for our routes.
window.addEventListener("hashchange", () => setTimeout(show, 0));
new MutationObserver(() => { if (isMine() && !$view.hidden) show(); }).observe($view, { childList: true });
setTimeout(show, 0);
