import type { Room } from "../types";
import { PAST_1 } from "./past1";
import { PAST_2 } from "./past2";
import { FUTURE_1 } from "./future1";
import { FUTURE_2 } from "./future2";

export const ROOMS: Room[] = [...PAST_1, ...PAST_2, ...FUTURE_1, ...FUTURE_2].sort((a, b) => a.year - b.year);
export const FIRST_YEAR = ROOMS[0].year;
export const LAST_YEAR = ROOMS[ROOMS.length - 1].year;
export const roomByYear = (year: number) => ROOMS.find((r) => r.year === year);

/** Nights that actually happened, for charts and counters. */
export const N2I_HISTORY = ROOMS.filter((r) => r.n2i?.stats).map((r) => ({ year: r.year, participants: r.n2i!.stats!.participants }));
