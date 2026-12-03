import { useEffect, useRef } from "react";
import type { Palette, SceneKind } from "../types";

type Props = { kind: SceneKind; palette: Palette; glyphs?: string; density?: number; still?: boolean };

/** A random generator seeded per scene, so a room always looks the same at rest. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

type Drawer = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void;

function makeDrawer(kind: SceneKind, p: Palette, glyphs: string, density: number, w: number, h: number): Drawer {
  const r = rng(kind.length * 7919 + Math.round(density * 100));
  const area = (w * h) / (1280 * 720);

  switch (kind) {
    case "constellation": {
      const n = Math.round(60 * density * Math.max(0.5, area));
      const nodes = Array.from({ length: n }, () => ({ x: r() * w, y: r() * h, vx: (r() - 0.5) * 0.25, vy: (r() - 0.5) * 0.25, s: 1 + r() * 2.2 }));
      const link = 140 * Math.sqrt(Math.max(0.6, area));
      return (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        for (const a of nodes) {
          a.x = (a.x + a.vx + w) % w;
          a.y = (a.y + a.vy + h) % h;
        }
        ctx.lineWidth = 1;
        for (let i = 0; i < n; i++)
          for (let j = i + 1; j < n; j++) {
            const a = nodes[i], b = nodes[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < link) {
              const pulse = 0.5 + 0.5 * Math.sin(t / 900 + i * 0.7);
              ctx.strokeStyle = hexA(p.accent, (1 - d / link) * 0.35 * pulse + 0.04);
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        nodes.forEach((a, i) => {
          ctx.fillStyle = i % 7 === 0 ? p.accent2 : p.accent;
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.s, 0, Math.PI * 2);
          ctx.fill();
        });
      };
    }
    case "rain": {
      const size = 16;
      const cols = Math.ceil(w / size);
      const chars = Array.from(glyphs || "01");
      const drops = Array.from({ length: cols }, () => ({ y: r() * h, v: 0.6 + r() * 1.6 * density, on: r() < 0.55 }));
      return (ctx, w, h) => {
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0,0,0,0.09)";
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
        ctx.font = `${size - 2}px ui-monospace, monospace`;
        drops.forEach((d, i) => {
          if (!d.on) return;
          const c = chars[Math.floor(Math.random() * chars.length)];
          ctx.fillStyle = Math.random() < 0.04 ? p.accent2 : hexA(p.accent, 0.75);
          ctx.fillText(c, i * size, d.y);
          d.y += d.v * size * 0.35;
          if (d.y > h + size) {
            d.y = -size * r() * 10;
            d.on = r() < 0.7;
          }
        });
      };
    }
    case "bubbles": {
      const n = Math.round(38 * density * Math.max(0.6, area));
      const bs = Array.from({ length: n }, () => ({ x: r() * w, y: r() * h, rad: 4 + r() * 26, v: 0.15 + r() * 0.5, ph: r() * 6 }));
      return (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        bs.forEach((b, i) => {
          b.y -= b.v;
          if (b.y < -b.rad * 2) {
            b.y = h + b.rad;
            b.x = r() * w;
          }
          const x = b.x + Math.sin(t / 1400 + b.ph) * 12;
          const col = i % 5 === 0 ? p.accent2 : p.accent;
          const g = ctx.createRadialGradient(x - b.rad / 3, b.y - b.rad / 3, 1, x, b.y, b.rad);
          g.addColorStop(0, hexA(col, 0.35));
          g.addColorStop(1, hexA(col, 0.02));
          ctx.fillStyle = g;
          ctx.strokeStyle = hexA(col, 0.4);
          ctx.beginPath();
          ctx.arc(x, b.y, b.rad, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
      };
    }
    case "waves": {
      const layers = 6;
      return (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        for (let l = 0; l < layers; l++) {
          const base = h * (0.45 + l * 0.09);
          const amp = 14 + l * 6 * density;
          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 8) {
            const y = base + Math.sin(x / (160 + l * 30) + t / (1500 - l * 120) + l) * amp + Math.sin(x / 70 + t / 900) * 3;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fillStyle = hexA(l % 2 ? p.accent : p.accent2, 0.05 + l * 0.025);
          ctx.fill();
        }
      };
    }
    case "starfield": {
      const n = Math.round(260 * density * Math.max(0.5, area));
      const st = Array.from({ length: n }, () => ({ x: (r() - 0.5) * w, y: (r() - 0.5) * h, z: r() * w }));
      return (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2;
        st.forEach((s, i) => {
          s.z -= 1.4 * density;
          if (s.z <= 1) {
            s.z = w;
            s.x = (r() - 0.5) * w;
            s.y = (r() - 0.5) * h;
          }
          const k = 220 / s.z;
          const x = cx + s.x * k, y = cy + s.y * k;
          const size = Math.max(0.3, (1 - s.z / w) * 2.6);
          ctx.fillStyle = hexA(i % 9 === 0 ? p.accent : p.ink, Math.min(1, 1.2 - s.z / w));
          ctx.fillRect(x, y, size, size);
        });
      };
    }
    case "grid": {
      return (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const horizon = h * 0.55;
        const glow = ctx.createLinearGradient(0, horizon - 120, 0, horizon + 10);
        glow.addColorStop(0, hexA(p.accent, 0));
        glow.addColorStop(1, hexA(p.accent, 0.25));
        ctx.fillStyle = glow;
        ctx.fillRect(0, horizon - 120, w, 130);
        ctx.strokeStyle = hexA(p.accent, 0.35);
        ctx.lineWidth = 1;
        const off = (t / 40) % 40;
        for (let i = 0; i < 26; i++) {
          const z = i * 40 + off;
          const y = horizon + (z * z) / 1400;
          if (y > h) break;
          ctx.globalAlpha = Math.min(1, z / 300);
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        for (let i = -24; i <= 24; i++) {
          ctx.beginPath();
          ctx.moveTo(w / 2 + i * 12, horizon);
          ctx.lineTo(w / 2 + i * w * 0.09, h);
          ctx.stroke();
        }
      };
    }
    case "orbit": {
      const rings = Array.from({ length: 5 }, (_, i) => ({ rx: 90 + i * 70, ry: 30 + i * 24, sp: 0.00035 / (i + 1), ph: r() * 6, tilt: -0.25 + r() * 0.1 }));
      return (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.72, cy = h * 0.42;
        const scale = Math.min(1.3, Math.max(0.6, w / 1200));
        const core = ctx.createRadialGradient(cx, cy, 2, cx, cy, 70 * scale);
        core.addColorStop(0, hexA(p.accent2, 0.9));
        core.addColorStop(0.35, hexA(p.accent, 0.55));
        core.addColorStop(1, hexA(p.accent, 0));
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(cx, cy, 70 * scale, 0, Math.PI * 2);
        ctx.fill();
        rings.forEach((g, i) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(g.tilt);
          ctx.strokeStyle = hexA(p.accent, 0.22);
          ctx.beginPath();
          ctx.ellipse(0, 0, g.rx * scale, g.ry * scale, 0, 0, Math.PI * 2);
          ctx.stroke();
          const a = g.ph + t * g.sp * density * 6;
          ctx.fillStyle = i % 2 ? p.accent2 : p.ink;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * g.rx * scale, Math.sin(a) * g.ry * scale, 3 + i * 0.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      };
    }
    case "aurora": {
      const ribbons = Array.from({ length: 4 }, (_, i) => ({ y: h * (0.18 + i * 0.12), ph: r() * 10, col: i % 2 ? p.accent2 : p.accent }));
      return (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";
        ribbons.forEach((rb, i) => {
          for (let x = 0; x < w; x += 6) {
            const y = rb.y + Math.sin(x / 220 + t / (2600 + i * 400) + rb.ph) * 40 * density + Math.sin(x / 90 + t / 1700) * 10;
            const len = 80 + Math.sin(x / 130 + t / 2000 + i) * 50;
            const g = ctx.createLinearGradient(x, y, x, y + len);
            g.addColorStop(0, hexA(rb.col, 0));
            g.addColorStop(0.4, hexA(rb.col, 0.12));
            g.addColorStop(1, hexA(rb.col, 0));
            ctx.fillStyle = g;
            ctx.fillRect(x, y, 6, len);
          }
        });
        ctx.globalCompositeOperation = "source-over";
      };
    }
    case "pixels": {
      const size = 22;
      const cols = Math.ceil(w / size), rows = Math.ceil(h / size);
      const cells = Array.from({ length: cols * rows }, () => ({ v: r() * 0.2, f: r() < 0.08 ? 0.002 + r() * 0.01 : 0 }));
      return (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        cells.forEach((c, i) => {
          if (!c.f) return;
          const a = (Math.sin(t * c.f + i) + 1) / 2;
          ctx.fillStyle = hexA(i % 11 === 0 ? p.accent2 : p.accent, a * 0.32 * density);
          ctx.fillRect((i % cols) * size + 2, Math.floor(i / cols) * size + 2, size - 4, size - 4);
        });
        if (Math.random() < 0.02) {
          // occasional glitch bar
          ctx.fillStyle = hexA(p.accent2, 0.15);
          ctx.fillRect(0, Math.random() * h, w, 2 + Math.random() * 8);
        }
      };
    }
  }
}

export function Scene({ kind, palette, glyphs = "", density = 1, still = false }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let draw: Drawer;
    let w = 0, h = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw = makeDrawer(kind, palette, glyphs, density, w, h);
      if (still) {
        // Warm up a few frames so the still image looks composed, not empty.
        for (let i = 0; i < 40; i++) draw(ctx, w, h, 4000 + i * 16);
      }
    };
    resize();

    const loop = (t: number) => {
      if (!document.hidden) draw(ctx, w, h, t);
      raf = requestAnimationFrame(loop);
    };
    if (!still) raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [kind, palette, glyphs, density, still]);

  return <canvas ref={ref} className="scene-canvas" aria-hidden="true" />;
}
