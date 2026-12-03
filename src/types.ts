export type Lang = "fr" | "en" | "ar";
/** A trilingual string. */
export type L = { fr: string; en: string; ar: string };
export const T = (fr: string, en: string, ar: string): L => ({ fr, en, ar });

export type SceneKind =
  | "constellation" // nodes + links (networks, neural nets)
  | "rain" // falling glyphs (code, data)
  | "bubbles" // floating cells / particles (health, ocean)
  | "waves" // layered sine waves (ocean, sound, climate)
  | "starfield" // warp stars (space, time travel)
  | "grid" // retro perspective grid (devices, crisis)
  | "orbit" // planets and orbits
  | "aurora" // soft ribbons (hope, future)
  | "pixels"; // blinking pixel field (screens, glitches)

export type Palette = {
  bg: [string, string]; // gradient top → bottom
  accent: string;
  accent2: string;
  ink: string; // main text colour on the scene
};

export type ExhibitKind = "ai" | "tech" | "science" | "space" | "health" | "planet" | "society" | "culture";

export type Exhibit = {
  kind: ExhibitKind;
  title: L;
  text: L;
  date?: string;
};

export type QuizArtifact = { type: "quiz"; q: L; options: L[]; answer: number; explain: L };
export type FlipArtifact = { type: "flip"; title: L; cards: { front: L; back: L }[] };
export type CompareArtifact = { type: "compare"; title: L; before: L; after: L; beforeLabel: L; afterLabel: L };
export type ChatArtifact = { type: "chat"; title: L; lines: { who: "user" | "ai"; text: L }[] };
export type BespokeArtifact = {
  type: "unlock" | "neurons" | "go" | "focus" | "bug2038" | "storm" | "counter" | "dial" | "memory";
  title: L;
  hint?: L;
  done?: L;
};
export type Artifact = QuizArtifact | FlipArtifact | CompareArtifact | ChatArtifact | BespokeArtifact;

export type N2IEdition = {
  edition: number;
  theme: L;
  /** Original French title of the national subject, as published. */
  original?: string;
  night?: string;
  stats?: { participants: number; teams: number; hubs?: number; schools?: number; challenges?: number; partners?: number };
  partners?: string[];
  winner?: string;
  fictional?: boolean;
};

export type Room = {
  year: number;
  wing: "past" | "future";
  title: L;
  tagline: L;
  intro: L;
  palette: Palette;
  scene: { kind: SceneKind; glyphs?: string; density?: number };
  exhibits: Exhibit[];
  n2i?: N2IEdition;
  artifact: Artifact;
  quote?: { text: L; who: string };
  /** An unpredictable turn in the future timeline. */
  twist?: boolean;
  sources?: { label: string; url: string }[];
};

/** The three ways of travelling through time; every story choice leans toward one of them. */
export type Trait = "curious" | "care" | "build";

export type Choice = { q: L; options: { label: L; reply: L; trait: Trait }[] };

export type TourStop = {
  year: number;
  text: L;
  ask?: { q: L; options: L[]; answer: number };
  choice?: Choice;
};

export type Tour = {
  id: string;
  title: L;
  subtitle: L;
  guide: { name: L; role: L };
  color: string;
  icon: "brain" | "heart" | "globe" | "message" | "rocket" | "code" | "moon" | "gamepad" | "city" | "sparkle" | "sun";
  /** Opening line of the story, before the first time jump. */
  prologue?: L;
  stops: TourStop[];
};

/** The museum's own architecture changes with time: each era borrows the web design of its years. */
export type Era = "gloss" | "flat" | "neon" | "holo";
export const eraOf = (year: number): Era => (year <= 2010 ? "gloss" : year <= 2016 ? "flat" : year <= 2026 ? "neon" : "holo");
export const ERA_NAMES: Record<Era, L> = {
  gloss: T("Ère du Web 2.0 brillant", "Glossy Web 2.0 era", "حقبة الويب 2.0 اللامع"),
  flat: T("Ère du design plat", "Flat design era", "حقبة التصميم المسطّح"),
  neon: T("Ère du verre et des néons", "Glass & neon era", "حقبة الزجاج والنيون"),
  holo: T("Ère holographique", "Holographic era", "الحقبة الهولوغرافية"),
};
