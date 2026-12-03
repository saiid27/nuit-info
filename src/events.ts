/** A tiny app-wide event bus: pages report what happens, the mascot decides whether to speak. */
export type AppEvent =
  | { type: "page"; page: string }
  | { type: "roomEnter"; year: number; first: boolean; twist: boolean }
  | { type: "solved"; year: number }
  | { type: "wrong" }
  | { type: "blocked"; reason: "choice" }
  | { type: "tourStart"; id: string }
  | { type: "tourEnd"; id: string }
  | { type: "anomaly"; n: number; total: number }
  | { type: "pingu"; state: "start" | "win" | "quit" }
  | { type: "network"; online: boolean }
  /** Fly through the tunnel from one year to another (room or tour change). */
  | { type: "travel"; from: number; to: number };

type Fn = (e: AppEvent) => void;
const subs = new Set<Fn>();

export const emit = (e: AppEvent) => subs.forEach((f) => f(e));
export const listen = (f: Fn) => {
  subs.add(f);
  return () => {
    subs.delete(f);
  };
};

/** True while the penguin game owns the keyboard. */
export const game = { active: false };
