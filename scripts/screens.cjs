// Layout check on 13 screen sizes (320×568 → 3440×1440, incl. landscape phone) × 9 pages.
// Usage: node scripts/screens.cjs <out-dir> [fr|en|ar]   (needs Playwright; CHROME=… for playwright-core)
let pw; try { pw = require('playwright'); } catch { pw = require('playwright-core'); }
const { chromium } = pw;
const http = require('http'), fs = require('fs'), path = require('path');
const DIST = path.join(__dirname, '..', 'dist'), OUT = process.argv[2];
const LANG = process.argv[3] || 'fr';
const T = { '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let f = path.join(DIST, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(DIST, 'index.html'); r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'text/html' }); r.end(fs.readFileSync(f)); }).listen(0);
const BASE = `http://localhost:${srv.address().port}/`;
const VIEWS = [[320, 568], [375, 667], [390, 844], [414, 896], [844, 390], [768, 1024], [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440], [3440, 1440]];
const PAGES = ['', 'voyage/2016', 'map', 'room/2012', 'room/2041', 'tours', 'tour/south?step=3', 'about', 'anomalies'];
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const issues = []; const shots = [];
  for (const [w, h] of VIEWS) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 800 && h > w, hasTouch: w < 1000 });
    await ctx.addInitScript((l) => { sessionStorage.setItem('musee-des-nuits:intro', '1'); localStorage.setItem('musee-des-nuits:v1', JSON.stringify({ lang: l, mascotLevel: 2 })); }, LANG);
    const p = await ctx.newPage();
    p.on('pageerror', (e) => issues.push(`${w}x${h} JS ${e.message}`));
    for (const pg of PAGES) {
      await p.goto(BASE + '#/' + pg); await p.waitForTimeout(pg.startsWith('voyage') ? 3500 : 1100);
      const tag = `${w}x${h} /${pg}`;
      const r = await p.evaluate(() => {
        const out = [];
        const vw = innerWidth, vh = innerHeight;
        const box = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return b.width && b.height ? b : null; };
        const hit = (a, c) => a && c && !(a.right <= c.left || c.right <= a.left || a.bottom <= c.top || c.bottom <= a.top);
        if (document.documentElement.scrollWidth > vw + 1) out.push(`horizontal overflow ${document.documentElement.scrollWidth}>${vw}`);
        // anything visible poking out to the right/left
        document.querySelectorAll('main h1, main h2, main .btn, main .chip, main .badge, .journey-controls, .journey-hud, .player-nav, .player-card').forEach((e) => {
          const b = e.getBoundingClientRect();
          if (b.width && (b.right > vw + 1 || b.left < -1)) out.push(`offscreen ${e.className || e.tagName} [${Math.round(b.left)},${Math.round(b.right)}]`);
        });
        const header = box('.topbar');
        if (header && header.height > vh * 0.35) out.push(`header too tall ${Math.round(header.height)}`);
        const mascot = box('.mascot-btn') || box('.mascot-tab');
        if (mascot && (mascot.bottom > vh + 1 || mascot.right > vw + 1 || mascot.top < (header?.bottom ?? 0) - 1)) out.push('mascot off-screen');
        // journey layout
        const ctrl = box('.journey-controls'), hud = box('.journey-hud'), enter = box('.journey-enter');
        if (ctrl) {
          if (ctrl.bottom > vh + 1) out.push('journey controls below fold');
          if (hit(hud, ctrl)) out.push('journey HUD overlaps controls');
          if (hit(mascot, ctrl)) out.push('mascot overlaps journey controls');
          if (hit(mascot, enter)) out.push('mascot overlaps enter button');
          if (hud && hud.top < (header?.bottom ?? 0)) out.push('HUD under header');
        }
        const pnav = document.querySelector('.player-nav .btn-accent');
        if (pnav && hit(mascot, pnav.getBoundingClientRect())) out.push('mascot overlaps tour Next');
        // headings clipped by their own box
        document.querySelectorAll('main h1:not(.sr-only), main h2:not(.sr-only)').forEach((e) => { if (e.scrollWidth > e.clientWidth + 2) out.push(`clipped heading "${e.textContent.slice(0, 20)}"`); });
        return out;
      });
      // sticky chronoscope must hug the header after scrolling
      if (pg.startsWith('room')) {
        await p.evaluate(() => scrollTo(0, 700)); await p.waitForTimeout(250);
        const gap = await p.evaluate(() => { const h = document.querySelector('.topbar').getBoundingClientRect(); const c = document.querySelector('.chrono').getBoundingClientRect(); return Math.round(c.top - h.bottom); });
        if (Math.abs(gap) > 1) r.push(`chronoscope gap ${gap}px`);
        await p.evaluate(() => scrollTo(0, 0));
      }
      r.forEach((x) => issues.push(`${tag}: ${x}`));
      if (['', 'voyage/2016', 'room/2012', 'tour/south?step=3'].includes(pg)) {
        const f = `${w}x${h}-${pg.replace(/[/?=]/g, '_') || 'hall'}.png`;
        await p.screenshot({ path: path.join(OUT, f) }); shots.push([f, tag]);
      }
    }
    await ctx.close();
  }
  // contact sheets for visual review
  for (const pg of ['hall', 'voyage_2016', 'room_2012', 'tour_south_step_3']) {
    const items = shots.filter(([f]) => f.endsWith(pg + '.png'));
    const html = `<body style="margin:0;background:#222;display:flex;flex-wrap:wrap;gap:8px;padding:8px;align-items:flex-start;font:12px sans-serif;color:#fff">${items.map(([f, t]) => `<figure style="margin:0"><img src="file://${OUT}/${f}" style="height:300px;border:1px solid #555"><figcaption>${t}</figcaption></figure>`).join('')}</body>`;
    fs.writeFileSync(path.join(OUT, `sheet-${pg}.html`), html);
    const q = await (await b.newContext({ viewport: { width: 2400, height: 1000 } })).newPage();
    await q.goto('file://' + path.join(OUT, `sheet-${pg}.html`)); await q.waitForTimeout(500);
    await q.screenshot({ path: path.join(OUT, `sheet-${pg}.png`), fullPage: true });
  }
  console.log(issues.length ? issues.join('\n') : 'NO LAYOUT ISSUES');
  await b.close(); srv.close();
})();
