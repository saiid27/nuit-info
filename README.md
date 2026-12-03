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
