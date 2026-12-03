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
- **Accessibility:**
  - French, English and Arabic (with right-to-left layout)
  - high contrast, text size, reduced motion (canvas animations stop)
  - keyboard navigation (← → between rooms and tour stops), screen-reader labels
- **Privacy and sobriety:** no trackers, no server, no images. Progress is kept in `localStorage`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ (hash routing, deployable anywhere)
```

Stack: React 18, TypeScript, Vite, Motion, Lucide icons; fonts Fraunces / Space Grotesk / Cairo (OFL, bundled).

## Content

- `src/data/past1.ts`, `past2.ts`: Archive Wing rooms
- `src/data/future1.ts`, `future2.ts`: future rooms
- `src/data/tours.ts`, `tours2.ts`: the 11 tours
- `src/data/storyChoices.ts`: decisions for the original 7 tours
- `src/data/endings.ts`: profiles and endings
- `src/i18n.ts`: interface text in FR / EN / AR

## Navigating the museum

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
| User control | Click the owl to open her panel: a **discreet ↔ chatty** slider (silent / discreet / normal / chatty), **"Hush"**, **minimise**, and a **pushy "old-school mascot" mode** that nags every 20 s so you can compare. Choices are saved in `localStorage`. Each message has a priority (1 = needed help, 2 = context, 3 = chatter) and is shown only if it is at or below the chosen level. |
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

**Concept.** Since the visitor came back from 2046, memories of the future have been leaking into the archive. **8 discreet anomalies** are part of the story. Clicking one (or pressing Enter on it) files it in a hidden **case file** (`#/anomalies`, linked discreetly in the footer as "⌁ Report an anomaly in reality"). The case file gives **one riddle-style clue per unfound anomaly**, plus an optional "reveal the place" button so the investigation stays accessible. The mascot can also give a random clue. Found anomalies glitch briefly so you can recognise them.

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

None of them changes the historical facts of the Archive Wing. Each sits on top of the real content (an added chip, a status bar, the decorative background number, the meter, the numbering, the footer, the timeline). All 8 are listed in `src/anomalies.tsx`, and each is marked with an `Anomaly:` comment where it is placed in the code.
