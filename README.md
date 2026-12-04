# Le Musée des Nuits · 2006–2046

**Nuit de l'Info 2026, 20th edition: "votre musée des réussites de l'Humanité".**

A prompt typed into an obscure AI threw you to 2046. You came back with one mission: build this museum before your memories of the future fade.

## What's inside

- **41 rooms, one per year**
  - **Archive Wing (2006–2026):** real history only, with sources. Each room crosses that year's defining tech or AI breakthrough with world events (pandemics, climate, society, space). Each also has a **Night's Corner** with the Nuit de l'Info's national subject, its sunset-to-sunrise times, figures, partners and winner for that year, taken from nuitdelinfo.com/archives.
  - **Wing of Future Memories (2027–2046):** plausible fiction built on real roadmaps (Artemis III, the Apophis flyby, ITER, the end of the ISS, asteroid 2024 YR4, the Unix 2038 bug…). Unpredictable twists are labelled "unstable memory": 2029, 2033, 2038, 2041 and 2045.
- **Animated scene per room**, drawn live on a canvas. There are nine scene types, each coloured with the room's own palette.
- **An interactive object in every room:**
  - quiz, flip cards, before/after slider, chat terminal
  - slide-to-unlock (2007), neural network (2012), go move 37 (2016), black-hole focus (2019), participants chart (2020), time dial (2026), solar storm (2029), 2038 overflow clock, memory game (2043)
- **11 interactive story tours, each crossing all 40 years:**
  - AI, health, planet, connected voices, space, shared code, the history of the Nuit de l'Info, games, cities, women in science, and Africa and the Arab world
  - each opens with a prologue from a guide living in 2046
  - at key years you make a decision; the guide reacts, and your logbook records it
  - you can't skip ahead past a decision you haven't made
  - every choice leans toward a profile (Explorer, Guardian or Builder), which picks the ending
  - the end screen recaps your path and adds a souvenir ticket; your overall profile across all tours appears on the Tours page
  - quiz checkpoints award memory crystals
- **Every room lists the stories that pass through it**, with links straight to that chapter.
- **"Memory of the future" meter:** every room you visit saves a fragment.
- **The architecture changes with time.** Each era borrows the web design of its years:
  - **glossy Web 2.0** (2006–2010): silver bevelled frames, reflected titles
  - **flat design** (2011–2016): solid blocks, long shadows
  - **glass & neon** (2017–2026)
  - **holographic** (2027–2046): iridescent rotating borders, scanlines, shimmering titles
  - Exhibit frames also tilt toward the mouse and catch the light.
- **Cinematic arrival**, once per session: a terminal types the prompt, an `int32` temporal overflow, a warp from 2026 to 2046, then the landing ("your memories are already fading"). Skippable with Esc; never shown with reduced motion.
- **Live night clock:** during the 20th Night (3 Dec 16:39 → 4 Dec 08:01, Paris time), the Hall counts down to sunrise.
- **Souvenir tickets:** at the end of each story, download a 1200×630 PNG of your ticket (tour, profile, your decisions on a 40-year line, crystals), or share it where the browser supports sharing files.
- **Offline-first:** a service worker generated from the final bundle caches the whole museum on the first visit. If the network drops, Noctua reminds you of 2029's Great Silence: the museum keeps working.
- **Installable** (web app manifest, icons), with a social preview image and a "temporal fault" screen instead of a blank page if anything crashes.
- **Accessibility:**
  - French, English and Arabic (with right-to-left layout)
  - high contrast, text size, reduced motion (canvas animations stop)
  - keyboard navigation (← → between rooms and tour stops), screen-reader labels
- **Privacy and sobriety:** no trackers, no server, no images. Progress is kept in `localStorage`.

## Run, test, deploy

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # content audit: 41 rooms, 11 tours, 46 decisions, 9 anomalies, every string in FR/EN/AR
npm run build    # static site in dist/ (hash routing + offline service worker, deployable anywhere)
npm run e2e      # 64 end-to-end checks
node scripts/screens.cjs out fr   # layout check on 13 screen sizes × 9 pages (overflow, overlaps, clipped text, off-screen controls) on dist/ (needs Playwright + Chromium; axe-core optional)
```

`npm run e2e` checks:
- the intro, plus the Hall's spiral and ribbon
- all 41 rooms in all 3 languages, including the right-to-left direction in Arabic
- every interactive object (13 types)
- keyboard navigation
- all 9 anomalies and the case file
- all 11 story tours played to their ending, with the ticket download
- the mascot's controls and their persistence
- Ctrl+K search
- Pingu (key capture, fish, Esc)
- **offline mode after a first visit**
- no horizontal scroll at 375 px in Arabic
- an **axe-core WCAG 2 A/AA scan** (no serious or critical issues)
- no console errors

The axe scan also passes in Arabic, in high contrast, and at 130 % text size with reduced motion.

**Deploy.**
- **Any static host** (Vercel, Netlify, Cloudflare Pages, GitHub Pages): build command `npm run build`, output folder `dist`. No rewrites are needed (hash routing, relative `base`).
- **Live site: https://saiid27.github.io/nuit-info/**, served by GitHub Pages from the `gh-pages` branch. The workflow (`.github/workflows/pages.yml`) runs `npm test`, builds with the site URL and republishes `gh-pages` on every push to `voyage-3d` (the default branch) or `main`.
- **Social previews:** set `SITE_URL=https://your-domain` at build time so the preview image has an absolute URL.

Stack: React 18, TypeScript, Vite, Motion, Lucide icons; fonts Fraunces / Space Grotesk / Cairo (OFL, bundled).

## Content

- `src/data/past1.ts`, `past2.ts`: Archive Wing rooms
- `src/data/future1.ts`, `future2.ts`: future rooms
- `src/data/tours.ts`, `tours2.ts`: the 11 tours
- `src/data/storyChoices.ts`: decisions for the original 7 tours
- `src/data/endings.ts`: profiles and endings
- `src/i18n.ts`: interface text in FR / EN / AR

## Navigating the museum

- **The Journey** (`#/voyage`, the museum's main door): a real-time 3D time tunnel (three.js, loaded only when needed).
  - **One gate per year**, in its room's colours and its era's shape: round rings for Web 2.0, square frames for flat design, hexagons for neon, double rotating arcs for the holographic future.
  - **Each era has its own portal architecture:** a chrome torus with glass beads (Web 2.0), stacked paper frames with geometric badges and long shadows (flat), neon tubes with circuit traces and a radar sweep (neon), a gyroscope of tumbling light rings (holographic). Every portal turns an engraved ring of all forty years, 2006 → 2046.
  - **The 2026 portal** is a large golden ring with a swirling vortex.
  - **Every portal is alive:** a translucent energy membrane swirls inside it and brightens as you approach, glowing particles orbit its rim, and era details decorate it (a glossy highlight arc, flat corner blocks, a second neon hexagon, holographic arcs). A Nuit de l'Info plaque hangs under each gate with its edition number and participant count; future editions are marked as imagined.
  - **Floating relics from that year's history** drift and bob around each gate, one per exhibit: the 2007 iPhone 📱, the cat 🐱 AlexNet learned to see, the go stone ⚫ of move 37, the M87* black hole 🕳️, Apophis ☄️, the footprint on Mars 👣, and more (`src/data/relics.ts`). Hover or tap one to read its story; click it to land in its room, scrolled to that exhibit, which glows. The same relics are listed as buttons in the info panel for keyboard and screen-reader users.
  - **Speed lines** stretch as you accelerate, the background colour shifts with each year, and twist gates flicker.
  - **To travel**, scroll, drag, swipe, use ← → (one year), PageUp/PageDown (five years) or Home/End, or press **Space** for the autopilot, which flies year by year and pauses at each gate.
  - **Enter** steps into the current year's room. An accessible slider covers the whole timeline.
  - **Fallback:** if WebGL is unavailable, you are pointed to the museum map.
- **Every change of year is a flight.** Moving from one room to another (next/previous, the chronoscope, Ctrl+K) or between two stops of a story tour flies you through every year in between, then dissolves into the destination. The flight is purely visual (clicks go through it), Esc lands immediately, it never lasts more than 2 s, and it is disabled with reduced motion.

- **Spiral of time** (Hall): the 41 rooms on a spiral, with 2006 at the centre, the golden 2026 portal halfway out and the future wing in dotted circles. Hover or tab over it, then step into a year.
- **Chronoscope:** a slim bar under the header in every room, one tick per year. Click any tick to jump there.
- **Ctrl+K / ⌘K:** search any year, word or tour (works in all three languages, ignores accents).
- **Surprise me** (Hall and mascot): a random room.
- **Time warp:** a short transition showing the new year when you change room (disabled with reduced motion).
- **Twist rooms** have a glitching title.

---

## Side challenge: "Faire revenir une mascotte d'antan" (CESI Arras)

**Noctua**, the museum's guardian owl (an original SVG design; she is also the guide of the "Night of the Nuitudiants" story).

| Requirement | How it's met |
|---|---|
| Original, consistent integration | The owl is the Nuit de l'Info's night animal, with her own moon badge, blinking eyes, a beak that moves while talking and a personality. She also appears as a guide in one tour. |
| Reacts to at least 3 situations | Arriving on the Hall, map, tours or case file; entering a new, revisited or twist room; a successful interactive object; a **wrong quiz answer**; being **blocked** in a story (Next pressed without choosing); a tour starting or ending; finding an anomaly; Pingu starting or winning; **60 s of inactivity**. Changing page clears any stale remark. |
| Genuinely useful | One-click actions: *next unvisited room*, *a story passing through here* (opens the tour at this year), *surprise me*, *Ctrl+K search*, *anomaly clue*, *keyboard shortcuts*, *release the penguin*. In tours she explains why "Next" is waiting, and after a wrong answer she says where to look. |
| User control | On phones and short screens she only volunteers priority-1 help so she never covers the page. Click the owl to open her panel: a **discreet ↔ chatty** slider (silent / discreet / normal / chatty), **"Hush"**, **minimise**, and a **pushy "old-school mascot" mode** that nags every 20 s so you can compare. Choices are saved in `localStorage`. Each message has a priority (1 = needed help, 2 = context, 3 = chatter) and is shown only if it is at or below the chosen level. |
| Accessibility | Keyboard reachable (Tab), Esc closes, text only (no sound), `aria-live="polite"` messages, high-contrast styles, and all her animations (bobbing, blinking, nagging) stop with reduced motion. On tour pages she sits at the top so she never covers the story controls. |

Code: `src/components/Mascot.tsx`, events in `src/events.ts`.

---

## Side challenge: "Le pingouin prend la page" (KPS)

**Pingu**, KPS's penguin, lived on an ice floe that melted in 2040 (see room 2040). He jumped through the 2026 portal and landed **on the museum page itself**. Help him collect **6 memory fish** to rebuild his floe.

Start the game from the footer ("Release the penguin"), from the mascot, or with Ctrl+K. It plays on whatever page you are on, using that page's real HTML elements:

| HTML element | Gameplay role |
|---|---|
| `p`, `li`, `h3`, `blockquote`, cards (`.exhibit`, `.door`, `.tour-card`, `.artifact`…) | **one-way platforms** you can land on |
| `.btn` buttons | **trampolines**: the button squashes and Pingu flies |
| `.chip` tags | **ice**: very low friction, Pingu slides |
| `h1`, `h2` headings | **head-butt** them from below and they jump |
| the bottom of the document | the sea floor |

Platforms are re-read from the live DOM every few frames, so a different page is a different level. The camera follows Pingu with the page scroll. Controls: ← → / A D to walk, Space / ↑ / W to jump, Esc to quit; touch pads appear on phones. While the game runs it captures the arrow keys, so you don't change room by accident. Changing page ends the game.

> The official KPS Pingu artwork was not provided with the brief; the penguin is an original SVG (`PenguinSvg` in `src/components/Pingu.tsx`) that can be replaced with the official asset.

---

## Side challenge: "Bug dans la matrice"

> ⚠️ **For the jury: please read this section only after you have explored the site**, to keep the discovery intact.

**Concept.** Since the visitor came back from 2046, memories of the future have been leaking into the archive. **9 discreet anomalies** are part of the story. Clicking one (or pressing Enter on it) files it in a hidden **case file** (`#/anomalies`, linked discreetly in the footer as "⌁ Report an anomaly in reality"). The case file gives **one riddle-style clue per unfound anomaly**, plus an optional "reveal the place" button so the investigation stays accessible. The mascot can also give a random clue. Found anomalies glitch briefly so you can recognise them.

| # | Where | The anomaly | Narrative intention |
|---|---|---|---|
| 1 | Room 2007, the slide-to-unlock iPhone | The status bar shows **"5G"** (5G was rolled out in 2019) | A future network bleeds into the very first smartphone |
| 2 | Room 2012, Night's Corner partner list | **"Mistral AI"** appears among the 2012 partners; it was founded in 2023 (room 2023) | A name slipped in from another era; it rewards checking facts against other rooms |
| 3 | Hall, time ribbon | The 2020 door reads **"2O2O"**, with letter Os instead of zeros (visible in the monospace font, where zeros are slashed) | The lockdown year is the only one that "isn't quite real" |
| 4 | Room 2041, giant outlined year behind the title | It reads **"2014"** instead of 2041 | In the room about fake videos and truth, the backdrop lies about its own date |
| 5 | Room 2029, header | The **"Memory of the future"** meter drops by 9 points while you are in this room | The solar storm of the Great Silence erases your memories too |
| 6 | About page, method cards | The cards are numbered **01, 02, 04**; 03 is missing | An erased memory, the one that would explain how you came back |
| 7 | Footer, in rooms 2027–2046 | "Built during the Night of Info **2046**" instead of 2026 | In the future wing, the museum believes it already lives in the future |
| 8 | Tour player timeline (every tour) | A faint extra dot sits **after 2046, in 2047**, beyond the last room | A memory not yet written, an invitation to write the next one |
| 9 | Last stop of any story tour (after at least one decision) | The guide says "And as you told me in {year}: « … »" and quotes an option **you did not pick**. The logbook proves it | A false memory planted by the matrix; it rewards players who read their own story |

None of them changes the historical facts of the Archive Wing. Each sits on top of the real content (an added chip, a status bar, the decorative background number, the meter, the numbering, the footer, the timeline). All 9 are listed in `src/anomalies.tsx`, and each is marked with an `Anomaly:` comment where it is placed in the code.
