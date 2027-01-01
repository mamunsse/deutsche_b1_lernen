import { test, expect } from "@playwright/test";
import { EXAMS } from "../../public/assets/data/exams/index.js";
import { mockById } from "../../public/assets/data/mocktests.js";
import { keysFor, PARTS } from "../../public/assets/js/scoring.js";

const exam = EXAMS[0];
const mock = mockById[exam.sb.mock];

test.beforeEach(async ({ page }) => {
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  // A fake voice that finishes at once, so listening can be tested without sound
  await page.addInitScript(() => {
    window.__spoken = [];
    Object.defineProperty(window, "speechSynthesis", { value: {
      getVoices: () => [{ name: "Anna", lang: "de-DE", voiceURI: "anna" }], addEventListener() {}, cancel() {},
      speak(u) { window.__spoken.push(u.text); setTimeout(() => { u.onstart?.(); u.onend?.(); }, 1); },
    } });
    window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
  });
  page.on("dialog", (d) => d.accept());
});
test.afterEach(async ({ page }) => expect(page.errors).toEqual([]));

async function fill(page, pid) {
  for (const [n, k] of Object.entries(keysFor(exam, pid, mock))) {
    const sel = page.locator(`select[data-n="${n}"]`);
    if (await sel.count()) await sel.selectOption(k);
    else await page.locator(`input[data-n="${n}"][value="${k}"]`).check();
  }
}

test("every screen opens with the right title and without sideways scrolling", async ({ page }) => {
  const screens = { "": "Deutsch B1", lernen: "Wörter", "lernen/charakter": "Charakter", "lernen/wohnen": "Wohnen", ueben: "Üben", grammatik: "Grammatik", "grammatik/passiv": "Passiv", pruefung: "Prüfung", "pruefung/info": "telc Deutsch B1", test: "Modelltests", "test/test1": "Modelltest 1", schreiben: "Schreiben", "schreiben/guide": "Strategie", "schreiben/1/a": "Neue Arbeit", "modell/exam1": "Prüfung 1", mehr: "Mehr", gespeichert: "Gespeichert", fortschritt: "Fortschritt", einstellungen: "Einstellungen" };
  for (const p of PARTS) for (const t of ["", "?tab=en", "?tab=loesung", "?tab=grammatik", "?tab=woerter"]) screens[`modell/exam1/ueben/${p.id}${t}`] = p.name;
  await page.goto("/");
  for (const [hash, title] of Object.entries(screens)) {
    await page.evaluate((h) => { location.hash = `#/${h}`; }, hash);
    await expect(page, hash).toHaveTitle(new RegExp(title));
    await expect(page.locator("#view h1")).toHaveCount(1);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over, `${hash} scrolls sideways`).toBeLessThanOrEqual(0);
    expect(await page.locator("#view").innerText(), hash).not.toMatch(/undefined|\[object|NaN/);
  }
});

test("practice: check a part, see mistakes, save a word", async ({ page }) => {
  await page.goto("/#/modell/exam1/ueben/lv1");
  await fill(page, "lv1");
  await page.locator('select[data-n="1"]').selectOption("a");
  await page.getByRole("button", { name: "Prüfen" }).click();
  await expect(page.locator("#ex-result")).toContainText("4 von 5 richtig");
  await page.getByRole("link", { name: "Lösung" }).click();
  await expect(page.locator(".tag.bad")).toHaveCount(1);
  await page.locator(".ex-tabs").getByRole("link", { name: "Wörter" }).click();
  await page.locator('[data-action="save"]').first().click();
  await page.goto("/#/gespeichert");
  await expect(page.locator(".items .row")).toHaveCount(1);
});

test("words page: save, search, hide German, filter, test", async ({ page }) => {
  await page.goto("/#/lernen");
  await page.locator('#v-charakter [data-action="save"]').first().click();
  await expect(page.locator("#v-saved")).toHaveText("1");
  await page.locator("#v-search").fill("unzuverlässig");
  await expect(page.locator(".v-card:visible")).toHaveCount(1);
  await page.locator("#v-search").fill("qqq");
  await expect(page.locator("#v-empty")).toBeVisible();
  await page.locator("#v-search").fill("");
  const de = page.locator("#v-charakter .de").first();
  await page.locator('.v-bar [data-setting="hideDe"]').check();
  await expect(de).toHaveCSS("color", "rgba(0, 0, 0, 0)");
  await de.click();
  await expect(de).not.toHaveCSS("color", "rgba(0, 0, 0, 0)");
  await page.locator("#v-menu summary").click();
  await page.locator('[data-action="v-none"]').click();
  await expect(page.locator(".v-card")).toHaveCount(0);
  await page.locator('[data-vtopic="charakter"]').click();
  await page.locator('[data-vtopic="stadt"]').click();
  await expect(page.locator(".v-card")).toHaveCount(2);
  await page.keyboard.press("Escape");
  await page.locator(".v-test").click();
  await expect(page.locator('input[name="topics"]:checked')).toHaveCount(2);
  await page.locator("#startbtn").click();
  await expect(page.locator(".flash")).toBeVisible();
});

test("simulation: full exam from start to pass", async ({ page }) => {
  await page.goto("/#/modell/exam1");
  await page.getByRole("button", { name: "Prüfung starten" }).click();
  await expect(page.locator("#ex-time")).toContainText(/89:|90:/);
  await expect(page.locator(".ex-tabs")).toHaveCount(0);
  for (const p of PARTS.filter((x) => x.block === 0)) {
    await page.evaluate((id) => { location.hash = `#/modell/exam1/sim/${id}`; }, p.id);
    await expect(page.locator("h1")).toHaveText(p.name);
    await fill(page, p.id);
  }
  await page.reload(); // answers survive a reload
  await expect(page.locator('select[data-n="31"]')).toHaveValue("auf");
  await page.getByRole("button", { name: /Abgeben/ }).click();
  await expect(page.locator("h1")).toHaveText("Hörverstehen, Teil 1");
  await page.locator('.ex-play[data-id="41"]').click();
  await expect(page.locator('.ex-play[data-id="41"]')).toHaveText("Schon gehört");
  for (const p of PARTS.filter((x) => x.block === 1)) {
    await page.evaluate((id) => { location.hash = `#/modell/exam1/sim/${id}`; }, p.id);
    await expect(page.locator("h1")).toHaveText(p.name);
    await fill(page, p.id);
  }
  await page.getByRole("button", { name: /Abgeben/ }).click();
  await page.locator("#ex-text").fill("Liebe Jana, vielen Dank für deine E-Mail.");
  await page.getByRole("button", { name: "Prüfung abgeben" }).click();
  await expect(page.locator("#view")).toContainText("Vorläufig");
  await expect(page.locator("#view")).toContainText("180 von 225");
  await page.getByRole("link", { name: "Text bewerten" }).click();
  for (const c of ["c1", "c2", "c3"]) await page.locator(`input[name="${c}"][value="9"]`).check();
  await page.getByRole("link", { name: "Zum Ergebnis" }).click();
  await expect(page.locator("#view")).toContainText("207 von 225");
  await expect(page.locator("#view")).toContainText("bestanden");
});

test("simulation: time runs out and the next block opens", async ({ page }) => {
  await page.goto("/#/modell/exam1");
  await page.getByRole("button", { name: "Prüfung starten" }).click();
  await expect(page.locator("#ex-time")).toBeVisible();
  await page.evaluate(() => { const s = JSON.parse(localStorage["b1-exam-v1"]); s.sim.exam1.deadline = Date.now() + 1500; localStorage["b1-exam-v1"] = JSON.stringify(s); });
  await page.reload();
  await expect(page.locator("h1")).toHaveText("Hörverstehen, Teil 1", { timeout: 6000 });
});

test("progress from the old version is kept, and a backup restores everything", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage["b1-lernen-v1"] = JSON.stringify({ saved: {}, srs: {}, activity: { "2026-10-13": 5 }, quiz: { passiv: 1 }, mock: { test1: { best: 24, last: 24, date: "2026-10-13" } }, settings: { goal: 30 } });
    localStorage["b1-schreiben-v1"] = JSON.stringify({ drafts: { "1a": "Liebe Jana" }, best: {}, done: {} });
  });
  await page.reload();
  await expect(page.locator("#view")).toContainText("von 30 Karten");
  await page.goto("/#/einstellungen");
  const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Backup herunterladen" }).click()]);
  const file = await dl.path();
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator("#importfile").setInputFiles({ name: "b.json", mimeType: "application/json", buffer: (await import("node:fs")).readFileSync(file) });
  await page.waitForEvent("load");
  await page.goto("/#/schreiben/1/a");
  await expect(page.locator("#sw-text")).toHaveValue("Liebe Jana");
});
