// Wörter page: every topic on one page, two columns, topic list on the right.
import { TOPICS, ITEMS, state, save, esc, canSpeak } from "./lib.js";

const topics = TOPICS.filter((t) => t.group === "alltag");
const SHOW = 6; // example sentences per topic before the "all" link
let ui, observer;
export function initWords(helpers) { ui = helpers; }

const hidden = () => new Set(state.settings.hiddenTopics || []);
const visible = () => topics.filter((t) => !hidden().has(t.id));

function row(item, tag = "li") {
  const on = !!state.saved[item.id];
  return `<${tag} class="row v-row ${on ? "is-saved" : ""}" data-id="${item.id}" data-find="${esc(`${item.de} ${item.en}`.toLowerCase())}">
    <div class="row-text" data-action="peek" tabindex="0" role="button">
      <span class="de" lang="de">${esc(item.de)}</span>${item.plural ? `<span class="v-pl" lang="de">${esc(item.plural)}</span>` : ""}
      <span class="en" lang="en">${esc(item.en)}</span>
    </div>
    <div class="v-act">
      <button class="v-btn v-save ${on ? "on" : ""}" data-action="save" aria-pressed="${on}" aria-label="${on ? "Gespeichert" : "Speichern"}"></button>
      ${canSpeak() ? `<button class="v-btn" data-action="speak" aria-label="Vorlesen">${ui.icon("speak")}</button>` : ""}
      <button class="v-btn" data-action="copy" aria-label="Kopieren">${ui.icon("copy")}</button>
    </div>
  </${tag}>`;
}

export function viewWords() {
  const list = visible();
  const savedN = Object.keys(state.saved).length;
  return `<section class="v-page ${state.settings.hideDe ? "v-hide" : ""}">
    <header class="v-head"><h1>Wörter</h1></header>
    <div class="v-bar">
      <input type="search" id="v-search" placeholder="Wort suchen" aria-label="Wort suchen" autocomplete="off">
      <label class="v-pill"><input type="checkbox" data-setting="hideDe" ${state.settings.hideDe ? "checked" : ""}> Deutsch verstecken</label>
      <details class="v-menu" id="v-menu"><summary class="v-pill">Themen <span class="v-n">${list.length}</span></summary>
        <div class="v-pop">
          <div class="v-pop-top"><button class="v-pill" data-action="v-all">Alle</button><button class="v-pill" data-action="v-none">Keine</button></div>
          ${topics.map((t) => `<label><input type="checkbox" data-vtopic="${t.id}" ${hidden().has(t.id) ? "" : "checked"}> <span>${t.icon} ${esc(t.de)}</span><small>${ITEMS.filter((i) => i.topic === t.id && i.kind === "w").length}</small></label>`).join("")}
        </div></details>
      <a class="v-pill" href="#/gespeichert">Gespeichert <span class="v-n on" id="v-saved">${savedN}</span></a>
      <a class="v-pill v-test ${list.length ? "" : "off"}" href="#/ueben?src=all&kind=w${list.length < topics.length ? `&topic=${list.map((t) => t.id).join(",")}` : ""}">Test</a>
    </div>
    <label class="v-jump">Gehe zu <select id="v-jump">${list.map((t) => `<option value="${t.id}">${t.icon} ${esc(t.de)}</option>`).join("")}</select></label>
    <div class="v-grid">
      <div class="v-main" id="v-main">
        ${list.map((t) => {
          const words = ITEMS.filter((i) => i.topic === t.id && i.kind === "w");
          const sents = ITEMS.filter((i) => i.topic === t.id && i.kind === "s");
          return `<article class="v-card" id="v-${t.id}" data-topic="${t.id}">
            <h2><span aria-hidden="true">${t.icon}</span> ${esc(t.de)} <small>${esc(t.en)}</small></h2>
            <h3>Wortschatz · ${words.length}</h3>
            <ul class="v-words">${words.map((i) => row(i)).join("")}</ul>
            <h3>Beispielsätze</h3>
            <ul class="v-sents">${sents.slice(0, SHOW).map((i) => row(i)).join("")}</ul>
            <p class="v-foot">${sents.length > SHOW ? `<a href="#/lernen/${t.id}">Alle ${sents.length} Sätze</a>` : ""}<a href="#/ueben?topic=${t.id}&kind=both">Dieses Thema üben</a></p>
          </article>`;
        }).join("")}
        <p class="v-empty" id="v-empty" ${list.length ? "hidden" : ""}>${list.length ? "Kein Wort gefunden." : "Wähle oben mindestens ein Thema."}</p>
      </div>
      <nav class="v-side" aria-label="Themen">
        <div class="v-side-top"><b>Themen</b><button class="v-pill" data-action="v-top">Nach oben ↑</button></div>
        ${list.map((t) => `<button data-action="v-go" data-topic="${t.id}">${esc(t.de)}</button>`).join("")}
      </nav>
    </div>
  </section>`;
}

const go = (id) => document.getElementById(`v-${id}`)?.scrollIntoView({ block: "start" });

export function afterWords() {
  observer?.disconnect();
  const mark = (id) => {
    document.querySelectorAll(".v-side [data-topic]").forEach((b) => {
      const on = b.dataset.topic === id;
      b.classList.toggle("on", on);
      if (on) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
      // scroll only the list itself, never the page
      if (on) { const s = b.parentElement; if (b.offsetTop < s.scrollTop || b.offsetTop + b.offsetHeight > s.scrollTop + s.clientHeight) s.scrollTop = b.offsetTop - 80; }
    });
    const sel = document.getElementById("v-jump");
    if (sel) sel.value = id;
  };
  observer = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && mark(e.target.dataset.topic)), { rootMargin: "-20% 0px -75% 0px" });
  document.querySelectorAll(".v-card").forEach((c) => observer.observe(c));
  if (visible()[0]) mark(visible()[0].id);
}

function setTopics(ids) {
  state.settings.hiddenTopics = topics.map((t) => t.id).filter((id) => !ids.includes(id));
  save();
  ui.rerender();
  document.getElementById("v-menu").open = true;
}

document.addEventListener("click", (e) => {
  const menu = document.getElementById("v-menu");
  if (!menu) return;
  if (menu.open && e.target.isConnected && !menu.contains(e.target)) menu.open = false;
  const el = e.target.closest("[data-action]");
  const a = el?.dataset.action;
  if (a === "v-go") go(el.dataset.topic);
  if (a === "v-top") window.scrollTo(0, 0);
  if (a === "v-all") setTopics(topics.map((t) => t.id));
  if (a === "v-none") setTopics([]);
});
document.addEventListener("keydown", (e) => {
  const menu = document.getElementById("v-menu");
  if (e.key === "Escape" && menu?.open) { menu.open = false; menu.querySelector("summary").focus(); }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "v-jump") go(e.target.value);
  if (e.target.dataset.vtopic) {
    const id = e.target.dataset.vtopic;
    const y = document.querySelector(".v-pop").scrollTop;
    setTopics([...document.querySelectorAll("[data-vtopic]:checked")].map((x) => x.dataset.vtopic));
    document.querySelector(".v-pop").scrollTop = y;
    document.querySelector(`[data-vtopic="${id}"]`).focus({ preventScroll: true });
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id !== "v-search") return;
  const q = e.target.value.trim().toLowerCase();
  let any = false;
  document.querySelectorAll(".v-card").forEach((c) => {
    let n = 0;
    c.querySelectorAll(".v-row").forEach((r) => { r.hidden = !!q && !r.dataset.find.includes(q); if (!r.hidden) n++; });
    c.hidden = n === 0;
    any ||= n > 0;
    c.querySelectorAll("h3").forEach((h) => { h.hidden = !h.nextElementSibling.querySelector(".v-row:not([hidden])"); });
  });
  document.getElementById("v-empty").hidden = any;
});
