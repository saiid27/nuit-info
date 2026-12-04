/*
 * End-to-end checks on the production build (dist/).
 * Usage: npm run build && npm run e2e
 * Needs Playwright (`playwright` or `playwright-core`) and Chromium on the machine; they are not project dependencies.
 * Set CHROME=/path/to/chrome when using playwright-core. Optional: axe-core for the accessibility scan, E2E_SHOTS=<dir> for screenshots.
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
let pw;
try {
  pw = require("playwright");
} catch {
  pw = require("playwright-core");
}
let axeSource = null;
try {
  axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
} catch {
  /* accessibility scan skipped */
}

const DIST = path.join(__dirname, "..", "dist");
const SHOTS = process.env.E2E_SHOTS || null;
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".woff": "font/woff", ".webmanifest": "application/manifest+json" };
const srv = http
  .createServer((q, r) => {
    let f = path.join(DIST, decodeURIComponent(q.url.split("?")[0]));
    if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(DIST, "index.html");
    r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
    r.end(fs.readFileSync(f));
  })
  .listen(0);
const BASE = `http://localhost:${srv.address().port}/`;

const results = [];
const check = (name, ok, info = "") => results.push({ name, ok: !!ok, info });
const wait = (p, ms) => p.waitForTimeout(ms);

(async () => {
  const browser = await pw.chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const errors = [];
  const newPage = async (opts = {}) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: "fr-FR", acceptDownloads: true, ...opts });
    // Skip the cinematic intro except where we test it.
    await ctx.addInitScript(() => {
      if (!location.hash.includes("intro")) sessionStorage.setItem("musee-des-nuits:intro", "1");
    });
    const p = await ctx.newPage();
    p.on("pageerror", (e) => errors.push(`${p.url()} ${e}`));
    p.on("console", (m) => m.type() === "error" && errors.push(`${p.url()} ${m.text()}`));
    return p;
  };
  const shot = async (p, name, full = false) => SHOTS && p.screenshot({ path: path.join(SHOTS, name), fullPage: full });
  const store = (p) => p.evaluate(() => JSON.parse(localStorage.getItem("musee-des-nuits:v1") || "{}"));

  // ── Intro
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    await p.goto(BASE + "#/?intro");
    await wait(p, 600);
    check("intro plays on first visit", await p.locator(".intro").count());
    await p.keyboard.press("Escape");
    await wait(p, 900);
    check("intro skippable with Esc", (await p.locator(".intro").count()) === 0);
    await ctx.close();
  }

  const p = await newPage();

  // ── A visitor who had chosen Arabic before falls back to FR/EN with no right-to-left leftovers
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: "ar" });
    await ctx.addInitScript(() => {
      sessionStorage.setItem("musee-des-nuits:intro", "1");
      localStorage.setItem("musee-des-nuits:v1", JSON.stringify({ lang: "ar" }));
    });
    const q = await ctx.newPage();
    await q.goto(BASE + "#/room/2012");
    await wait(q, 900);
    const st = await q.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, btns: document.querySelectorAll(".lang-quick button").length }));
    check("only FR/EN offered; old Arabic setting falls back", ["fr", "en"].includes(st.lang) && st.dir === "ltr" && st.btns === 2, JSON.stringify(st));
    await ctx.close();
  }

  // ── Hall
  await p.goto(BASE + "#/");
  await wait(p, 1500);
  check("hall: spiral has 41 rooms", (await p.locator(".spiral-dot").count()) === 41);
  check("hall: ribbon has 41 doors", (await p.locator(".ribbon-door").count()) === 41);
  await shot(p, "hall.png", true);

  // ── The journey (3D time tunnel)
  await p.goto(BASE + "#/voyage");
  await wait(p, 2500);
  const jy = async () => (await p.locator(".journey-year").innerText()).trim();
  check("journey: tunnel canvas renders", await p.evaluate(() => !!document.querySelector(".journey-canvas")?.getAttribute("data-engine")));
  await p.locator("body").click({ position: { x: 700, y: 500 } });
  await p.keyboard.press("ArrowRight");
  await p.keyboard.press("ArrowRight");
  await wait(p, 2500);
  check("journey: → flies forward year by year", (await jy()) === "2008", await jy());
  await p.locator(".journey-range input").fill("20");
  await wait(p, 3000);
  check("journey: slider flies to 2026", (await jy()) === "2026", await jy());
  await p.locator(".journey-enter").click();
  await wait(p, 900);
  check("journey: step into the room", p.url().endsWith("room/2026"));
  await p.locator('.chrono a[href$="room/2030"]').click();
  await wait(p, 300);
  check("room change triggers a flight", await p.locator(".flight.is-on").count());
  await wait(p, 2300);
  check("flight lands and clears", (await p.locator(".flight.is-on").count()) === 0 && p.url().endsWith("room/2030"));

  // ── Every room, every language
  for (const lang of ["fr", "en"]) {
    await p.evaluate((l) => {
      const s = JSON.parse(localStorage.getItem("musee-des-nuits:v1") || "{}");
      localStorage.setItem("musee-des-nuits:v1", JSON.stringify({ ...s, lang: l, mascotLevel: 0 }));
    }, lang);
    await p.reload();
    let bad = [];
    for (let y = 2006; y <= 2046; y++) {
      await p.goto(BASE + `#/room/${y}`);
      await wait(p, 250);
      const ok = await p.evaluate(() => ({
        title: document.querySelector(".room-title-text")?.textContent?.trim().length > 2,
        ex: document.querySelectorAll(".exhibit").length >= 3,
        art: !!document.querySelector(".artifact"),
        chrono: document.querySelectorAll(".chrono li").length === 41,
        dir: document.documentElement.dir,
      }));
      if (!ok.title || !ok.ex || !ok.art || !ok.chrono || ok.dir !== "ltr") bad.push(`${y}:${JSON.stringify(ok)}`);
    }
    check(`41 rooms render complete in ${lang}`, bad.length === 0, bad.join(" "));
  }
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("musee-des-nuits:v1") || "{}");
    localStorage.setItem("musee-des-nuits:v1", JSON.stringify({ ...s, lang: "fr", mascotLevel: 2 }));
  });
  await p.reload();

  // ── Interactive objects
  const solved = async () => !!(await p.waitForSelector(".artifact.is-solved", { timeout: 2500 }).catch(() => null));
  const room = async (y) => {
    await p.goto(BASE + `#/room/${y}`);
    await wait(p, 700);
  };
  await room(2006); // quiz: answer is option B
  await p.locator(".quiz-opt").nth(1).click();
  check("quiz: right answer solves", await solved());
  await room(2008);
  await p.locator(".quiz-opt").nth(0).click();
  await wait(p, 300);
  check("quiz: wrong answer offers retry", await p.getByRole("button", { name: /Réessayer/ }).count());
  await room(2009);
  for (const c of await p.locator(".flip-card").all()) await c.click();
  check("flip cards: all flipped solves", await solved());
  await room(2013);
  await p.locator(".compare input[type=range]").fill("100");
  check("compare slider solves", await solved());
  await room(2007);
  await p.locator(".unlock input[type=range]").fill("100");
  check("slide to unlock solves", await solved());
  await room(2012);
  for (const b of await p.locator(".neuron-inputs .chip").all()) await b.click();
  check("neural network lights up", await solved());
  await room(2016);
  await p.locator(".go-hit").first().click();
  check("go board reveals move 37", await solved());
  await room(2019);
  for (let i = 0; i < 7; i++) await p.locator(".focus .btn").click();
  check("black hole focus solves", await solved());
  await room(2020);
  for (const i of [0, 5, 13, 14]) await p.locator(".bar").nth(i).click();
  check("participants chart solves after 2020", await solved());
  await room(2026);
  await p.locator(".dial-range").fill("2046");
  check("dial to 2046 solves and opens future wing link", (await solved()) && (await p.locator(".dial a[href*='2027']").count()));
  await room(2029);
  await p.locator(".storm > .btn").click();
  for (const b of await p.locator(".storm-sys:not(.is-dead)").all()) await b.click();
  check("solar storm: offline systems restore", await solved());
  await room(2038);
  await p.getByRole("button", { name: /Compte à rebours/ }).click();
  await wait(p, 1500);
  await p.getByRole("button", { name: /correctif/ }).click();
  check("2038 patch applied in time", await solved());
  await room(2022);
  for (let i = 0; i < 4; i++) {
    await wait(p, 1500);
    const b = p.locator(".chat-send");
    if (await b.count()) await b.click();
  }
  await wait(p, 2500);
  check("chat terminal completes", await solved());
  await room(2043);
  const labels = await p.locator(".mem-card").count();
  // brute-force the memory game: try every pair until all are found
  const done43 = async () => (await p.locator(".artifact.is-solved").count()) > 0;
  for (let i = 0; i < labels && !(await done43()); i++)
    for (let j = i + 1; j < labels && !(await done43()); j++) {
      const ci = p.locator(".mem-card").nth(i), cj = p.locator(".mem-card").nth(j);
      if ((await ci.getAttribute("class")).includes("is-found") || (await cj.getAttribute("class")).includes("is-found")) continue;
      await ci.click();
      await cj.click();
      await wait(p, 760);
    }
  check("memory game solvable", await solved());
  check("crystals counted", (await store(p)).crystals >= 13, `crystals=${(await store(p)).crystals}`);

  // ── Keyboard room navigation
  await room(2010);
  await p.locator("body").click({ position: { x: 5, y: 400 } });
  await p.keyboard.press("ArrowRight");
  await wait(p, 600);
  check("→ goes to next room", p.url().endsWith("room/2011"));

  // ── Anomalies
  const anomalyCount = async () => (await store(p)).anomalies?.length ?? 0;
  await p.goto(BASE + "#/");
  await wait(p, 900);
  await p.locator(".ribbon .anomaly").click();
  await room(2007);
  await p.locator(".phone-status .anomaly").click();
  await room(2012);
  await p.locator(".n2i .anomaly").click();
  await room(2029);
  await p.locator(".topbar .anomaly").click();
  await room(2041);
  await p.locator(".room-year-bg.anomaly").click({ force: true });
  await room(2031);
  await p.locator(".footer .anomaly").click();
  await p.goto(BASE + "#/about");
  await wait(p, 800);
  await p.locator(".method .anomaly").click();
  await p.goto(BASE + "#/tour/code?step=0");
  await wait(p, 800);
  await p.locator(".track-ghost .anomaly").click();
  check("8 placed anomalies found", (await anomalyCount()) === 8, `found=${await anomalyCount()}`);

  // ── All 11 story tours, played to the end
  const ids = ["machines", "health", "planet", "voices", "space", "code", "nights", "games", "cities", "women", "south"];
  let falseMemorySeen = false;
  for (const id of ids) {
    await p.goto(BASE + `#/tour/${id}`);
    await wait(p, 700);
    await p.getByRole("button", { name: /Commencer/ }).click();
    let guard = 0;
    while (!(await p.locator(".ending-title").count()) && guard++ < 40) {
      await wait(p, 550);
      const skip = p.locator(".skip-btn");
      if (await skip.count()) await skip.first().click();
      await wait(p, 250);
      const opt = p.locator(".story-opt:not(:disabled)");
      if (await opt.count()) {
        await opt.nth(guard % 3).click();
        await wait(p, 200);
      }
      const ask = p.locator(".tour-ask .quiz-opt");
      if (await ask.count()) await ask.first().click();
      const recall = p.locator(".guide-recall .anomaly");
      if (await recall.count()) {
        await recall.click();
        falseMemorySeen = true;
      }
      await p.locator(".player-nav .btn-accent").click({ force: true });
      await wait(p, 450);
    }
    const ok = await p.locator(".ending-title").count();
    let dl = false;
    if (ok) {
      const [d] = await Promise.all([p.waitForEvent("download", { timeout: 5000 }).catch(() => null), p.getByRole("button", { name: /Télécharger/ }).click()]);
      dl = !!d;
      if (d && SHOTS && id === "south") await d.saveAs(path.join(SHOTS, "ticket-south.png"));
    }
    if (!ok && SHOTS) await shot(p, `stuck-${id}.png`);
    check(`tour "${id}" playable to its ending + ticket`, ok && dl, ok ? (dl ? "" : "no download") : `stuck at ${p.url().split("#")[1]}`);
  }
  check("false-memory anomaly appears on a last stop", falseMemorySeen);
  check("all 9 anomalies filed", (await anomalyCount()) === 9, `found=${await anomalyCount()}`);
  await p.goto(BASE + "#/anomalies");
  await wait(p, 700);
  check("case file shows 9 found", (await p.locator(".case.is-found").count()) === 9);
  await p.goto(BASE + "#/tours");
  await wait(p, 600);
  check("tours page shows a profile", !(await p.locator(".profile-card h2").innerText()).includes("—"));

  // ── Mascot
  await room(2015);
  await p.locator(".mascot-btn").click();
  await p.locator(".mascot-level input").fill("3");
  await p.locator(".mascot-check input").check();
  await p.reload();
  await wait(p, 800);
  let st = await store(p);
  check("mascot level + pushy mode persist", st.mascotLevel === 3 && st.clippy === true);
  await p.locator(".mascot-btn").click();
  await p.getByRole("button", { name: /Réduire/ }).click();
  await wait(p, 300);
  check("mascot can be minimised", await p.locator(".mascot-tab").count());
  await p.locator(".mascot-tab").click();
  await p.locator(".mascot-btn").click();
  await p.getByRole("button", { name: /tais-toi/ }).click();
  st = await store(p);
  check("mascot can be silenced", st.mascotLevel === 0 && st.clippy === false);
  await p.locator(".mascot-btn").click();
  await p.locator(".mascot-level input").fill("2");
  await p.locator(".mascot-btn").click();

  // ── Command palette
  await p.keyboard.press("Control+k");
  await wait(p, 300);
  await p.keyboard.type("alphago");
  await wait(p, 200);
  await p.keyboard.press("Enter");
  await wait(p, 700);
  check("Ctrl+K search finds AlphaGo room", p.url().endsWith("room/2016"));

  // ── Pingu
  await room(2012);
  await p.evaluate(() => scrollTo(0, 0));
  await p.locator(".footer-links button").first().click();
  await p.getByRole("button", { name: /parti/ }).click();
  await wait(p, 600);
  await p.keyboard.down("ArrowRight");
  await wait(p, 600);
  await p.keyboard.up("ArrowRight");
  check("pingu: arrows don't change room while playing", p.url().endsWith("room/2012"));
  check("pingu: penguin and fish on the page", (await p.locator(".pingu").count()) && (await p.locator(".pingu-fish").count()) === 6);
  await p.keyboard.press("Escape");
  await wait(p, 300);
  check("pingu: Esc quits", (await p.locator(".pingu").count()) === 0);

  // ── Offline (service worker)
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const q = await ctx.newPage();
    await q.goto(BASE + "#/room/2029");
    await q.waitForFunction(() => navigator.serviceWorker?.controller || navigator.serviceWorker?.ready, null, { timeout: 8000 }).catch(() => null);
    await q.reload();
    await wait(q, 1500);
    await ctx.setOffline(true);
    await q.goto(BASE + "#/room/2046");
    await wait(q, 1500);
    check("works offline after first visit", (await q.locator(".room-title-text").count()) && (await q.locator(".room-title-text").innerText()).length > 3);
    await ctx.close();
  }

  // ── Mobile layout
  {
    const m = await newPage({ viewport: { width: 375, height: 760 }, locale: "en-US" });
    const over = [];
    for (const h of ["", "map", "tours", "about", "anomalies", "room/2012", "room/2029", "room/2041", "tour/south?step=3"]) {
      await m.goto(BASE + "#/" + h);
      await wait(m, 700);
      const sw = await m.evaluate(() => document.documentElement.scrollWidth);
      if (sw > 376) over.push(`${h}:${sw}`);
    }
    check("no horizontal scroll at 375 px (English)", over.length === 0, over.join(" "));
    await shot(m, "mobile-en.png", true);
  }

  // ── Accessibility (axe-core)
  if (axeSource) {
    const a = await newPage();
    for (const h of ["", "voyage", "map", "room/2016", "room/2033", "tours", "tour/health?step=1", "about", "anomalies"]) {
      await a.goto(BASE + "#/" + h);
      await wait(a, 1200);
      await a.addScriptTag({ content: axeSource });
      const res = await a.evaluate(async () => {
        const r = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } });
        return r.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}(${v.nodes.length}): ${v.nodes[0]?.target}`);
      });
      check(`a11y serious/critical: /${h || "hall"}`, res.length === 0, res.join(" | "));
    }
  } else check("a11y scan (axe-core not installed: skipped)", true);

  check("no console errors", errors.length === 0, errors.slice(0, 5).join(" || "));

  await browser.close();
  srv.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.info ? "  — " + r.info : ""}`);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  process.exit(failed.length ? 1 : 0);
})();
