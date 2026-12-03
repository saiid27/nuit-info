import { useEffect, useRef, useState } from "react";
import { useApp } from "../state";
import { listen } from "../events";
import { ROOMS } from "../data/rooms";
import type { TimeTunnel } from "../scenes/tunnel";

/**
 * Every change of year is a flight: the tunnel appears over the page, flies through each year
 * between the old room and the new one, then dissolves into the new room. Loaded on first use.
 */
export function FlightLayer() {
  const { lang, reduceMotion } = useApp();
  const canvas = useRef<HTMLCanvasElement>(null);
  const tunnel = useRef<TimeTunnel | null>(null);
  const tunnelLang = useRef(lang);
  const [on, setOn] = useState(false);
  const [year, setYear] = useState<number | null>(null);
  const hide = useRef<ReturnType<typeof setTimeout>>();
  const cap = useRef<ReturnType<typeof setTimeout>>();

  useEffect(
    () => () => {
      clearTimeout(cap.current);
      tunnel.current?.dispose();
    },
    [],
  );

  useEffect(
    () =>
      listen(async (e) => {
        if (e.type !== "travel" || reduceMotion || e.from === e.to || !canvas.current) return;
        const from = ROOMS.findIndex((r) => r.year === e.from);
        const to = ROOMS.findIndex((r) => r.year === e.to);
        if (from < 0 || to < 0) return;
        if (!tunnel.current || tunnelLang.current !== lang) {
          tunnel.current?.dispose();
          const { TimeTunnel } = await import("../scenes/tunnel");
          tunnelLang.current = lang;
          tunnel.current = new TimeTunnel(canvas.current, {
            rooms: ROOMS,
            lang,
            reduceMotion: false,
            onMove: (pos) => {
              setYear(ROOMS[Math.round(pos)].year);
              const t = tunnel.current;
              if (t && Math.abs(pos - t.target) < 0.03 && !hide.current) {
                hide.current = setTimeout(() => {
                  setOn(false);
                  t.stop();
                  clearTimeout(cap.current);
                  hide.current = undefined;
                }, 220);
              }
            },
          });
        }
        clearTimeout(hide.current);
        hide.current = undefined;
        const t = tunnel.current;
        t.resize();
        t.jumpTo(from);
        t.setTarget(to);
        setYear(e.from);
        setOn(true);
        t.start();
        // On slow devices never hold the page hostage: land after 2.4 s whatever happens.
        clearTimeout(cap.current);
        cap.current = setTimeout(() => {
          t.stop();
          setOn(false);
        }, 2000);
      }),
    [lang, reduceMotion],
  );

  // The flight is purely visual: clicks go through to the page; Esc lands immediately.
  useEffect(() => {
    if (!on) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && tunnel.current?.jumpTo(tunnel.current.target);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [on]);

  return (
    <div className={`flight ${on ? "is-on" : ""}`} aria-hidden="true">
      <canvas ref={canvas} className="flight-canvas" />
      {on && year !== null && <span className="flight-year mono">{year}</span>}
    </div>
  );
}
