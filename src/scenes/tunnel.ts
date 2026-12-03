import * as THREE from "three";
import type { Room } from "../types";
import { eraOf } from "../types";
import { RELICS } from "../data/relics";

const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';

/**
 * The time tunnel: one gate per year along a gently winding path.
 * Position is a float index (0 = 2006 … 40 = 2046); the camera eases toward a target position,
 * particles stream past and stretch into speed lines when you travel fast.
 */
export const SPACING = 34;
const STARS = 2600;
const STREAKS = 700;

type Relic = { sprite: THREE.Sprite; base: THREE.Vector3; phase: number; exhibit: number };
type Gate = { group: THREE.Group; spin: THREE.Object3D[]; label: THREE.Sprite; glow: THREE.Sprite; room: Room; membrane: THREE.Mesh; relics: Relic[]; badge?: THREE.Sprite };
export type RelicHit = { year: number; exhibit: number };

export type TunnelOptions = {
  rooms: Room[];
  lang: "fr" | "en" | "ar";
  reduceMotion: boolean;
  onMove?: (pos: number, speed: number) => void;
  /** Shift the vanishing point sideways (fraction of width) so the gates sit beside the text panel. */
  shift?: number;
};

const pathPoint = (i: number) => new THREE.Vector3(Math.sin(i * 0.45) * 5, Math.cos(i * 0.32) * 3, -i * SPACING);

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.45)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/** A white spiral of energy, tinted per gate, for the portal membrane. */
function swirlTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  grad.addColorStop(0, "rgba(255,255,255,0.55)");
  grad.addColorStop(0.55, "rgba(255,255,255,0.08)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  g.translate(256, 256);
  for (let arm = 0; arm < 5; arm++) {
    g.rotate((Math.PI * 2) / 5);
    g.beginPath();
    for (let k = 0; k < 120; k++) {
      const a = k * 0.06, d = k * 2.1;
      g.lineTo(Math.cos(a) * d, Math.sin(a) * d);
    }
    g.strokeStyle = "rgba(255,255,255,0.35)";
    g.lineWidth = 6;
    g.stroke();
  }
  return new THREE.CanvasTexture(c);
}

/** A museum relic: an emoji object in a glowing medallion, with its caption. */
function relicTexture(emoji: string, caption: string, accent: string, lang: TunnelOptions["lang"]) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 560;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(256, 220, 20, 256, 220, 200);
  grad.addColorStop(0, "rgba(255,255,255,0.22)");
  grad.addColorStop(0.6, "rgba(10,12,40,0.75)");
  grad.addColorStop(1, "rgba(10,12,40,0)");
  g.fillStyle = grad;
  g.beginPath();
  g.arc(256, 220, 200, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = accent;
  g.lineWidth = 8;
  g.shadowColor = accent;
  g.shadowBlur = 30;
  g.beginPath();
  g.arc(256, 220, 150, 0, Math.PI * 2);
  g.stroke();
  g.shadowBlur = 0;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `170px ${EMOJI_FONT}`;
  g.fillText(emoji, 256, 228);
  // caption pill
  const font = lang === "ar" ? "Cairo" : "Space Grotesk Variable";
  g.font = `600 40px ${font}, sans-serif`;
  g.direction = lang === "ar" ? "rtl" : "ltr";
  const w = Math.min(500, g.measureText(caption).width + 48);
  g.fillStyle = "rgba(5,7,26,0.85)";
  g.beginPath();
  g.roundRect(256 - w / 2, 430, w, 66, 33);
  g.fill();
  g.strokeStyle = accent;
  g.lineWidth = 3;
  g.stroke();
  g.fillStyle = "#ffffff";
  g.fillText(caption, 256, 465, 470);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** The Night of Info plaque hanging under each gate. */
function badgeTexture(room: Room, lang: TunnelOptions["lang"]) {
  const n = room.n2i;
  if (!n || n.edition <= 0) return null;
  const c = document.createElement("canvas");
  c.width = 768;
  c.height = 110;
  const g = c.getContext("2d")!;
  g.fillStyle = n.fictional ? "rgba(5,7,26,0.6)" : "rgba(255,210,63,0.16)";
  g.strokeStyle = "#ffd23f";
  g.lineWidth = 3;
  if (n.fictional) g.setLineDash([12, 8]);
  g.beginPath();
  g.roundRect(4, 4, 760, 102, 51);
  g.fill();
  g.stroke();
  g.setLineDash([]);
  // crescent
  g.fillStyle = "#ffd23f";
  g.beginPath();
  g.arc(62, 55, 30, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#0b0f26";
  g.beginPath();
  g.arc(74, 46, 26, 0, Math.PI * 2);
  g.fill();
  const font = lang === "ar" ? "Cairo" : "Space Grotesk Variable";
  const label = lang === "fr" ? "Nuit de l'Info" : lang === "en" ? "Night of Info" : "ليلة المعلوماتية";
  const people = n.stats ? ` · ${n.stats.participants.toLocaleString(lang === "ar" ? "ar-u-nu-latn" : lang)} ${lang === "fr" ? "participants" : lang === "en" ? "participants" : "مشارك"}` : n.fictional ? (lang === "fr" ? " · imaginée" : lang === "en" ? " · imagined" : " · متخيَّلة") : "";
  g.fillStyle = "#ffd23f";
  g.font = `700 44px ${font}, sans-serif`;
  g.textBaseline = "middle";
  g.direction = lang === "ar" ? "rtl" : "ltr";
  g.textAlign = lang === "ar" ? "right" : "left";
  g.fillText(`${label} #${n.edition}${people}`, lang === "ar" ? 740 : 110, 57, 630);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function labelTexture(room: Room, lang: TunnelOptions["lang"]) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 300;
  const g = c.getContext("2d")!;
  g.textAlign = "center";
  g.direction = lang === "ar" ? "rtl" : "ltr";
  g.fillStyle = room.palette.accent;
  g.font = `800 150px ui-monospace, Menlo, monospace`;
  g.shadowColor = room.palette.accent;
  g.shadowBlur = 30;
  g.fillText(String(room.year), 512, 150);
  g.shadowBlur = 0;
  g.fillStyle = "#ffffff";
  const font = lang === "ar" ? "Cairo" : "Fraunces Variable";
  g.font = `700 56px ${font}, Georgia, serif`;
  g.fillText(room.title[lang], 512, 240, 980);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Gate silhouette follows the era: circle (Web 2.0), square (flat), hexagon (neon), double ring (holographic). */
function gateMeshes(room: Room, dot: THREE.Texture) {
  const era = eraOf(room.year);
  const color = new THREE.Color(room.palette.accent);
  const color2 = new THREE.Color(room.palette.accent2);
  const portal = room.year === 2026;
  const r = portal ? 8.2 : 6.5;
  const segs = era === "flat" ? 4 : era === "neon" ? 6 : 96;
  const out: THREE.Object3D[] = [];
  const spin: THREE.Object3D[] = [];
  const mat = (c: THREE.Color, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });

  const ring = new THREE.Mesh(new THREE.RingGeometry(r - (portal ? 0.45 : 0.22), r, segs, 1), mat(color));
  if (era === "flat") ring.rotation.z = Math.PI / 4;
  out.push(ring);
  // inner accent ring, slightly smaller, spinning the other way
  const inner = new THREE.Mesh(new THREE.RingGeometry(r * 0.82 - 0.06, r * 0.82, segs, 1, 0, era === "holo" ? Math.PI * 1.4 : Math.PI * 2), mat(color2, 0.7));
  out.push(inner);
  spin.push(inner);
  if (era === "holo") {
    const third = new THREE.Mesh(new THREE.RingGeometry(r * 1.12 - 0.05, r * 1.12, 96, 1, 0, Math.PI * 0.9), mat(color, 0.55));
    out.push(third);
    spin.push(third);
  }
  if (portal) {
    // a vortex of dots swirling inside the 2026 portal
    const n = 600;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = i * 0.37, d = (i / n) * r * 0.95;
      pos.set([Math.cos(a) * d, Math.sin(a) * d, 0], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const vortex = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffd23f, map: dot, size: 0.22, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }));
    out.push(vortex);
    spin.push(vortex);
  }
  // electrons: glowing particles orbiting just outside the ring
  {
    const n = portal ? 90 : 46;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const d = r + 0.45 + Math.sin(i * 7.3) * 0.25;
      pos.set([Math.cos(a) * d, Math.sin(a) * d, Math.sin(i * 3.1) * 0.6], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const orbit = new THREE.Points(g, new THREE.PointsMaterial({ color: color2, map: dot, size: portal ? 0.7 : 0.55, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
    out.push(orbit);
    spin.push(orbit);
  }
  // era decorations
  if (era === "gloss") {
    // a glossy highlight on the upper rim, like a 2007 aqua button
    const shine = new THREE.Mesh(new THREE.RingGeometry(r - 0.2, r + 0.25, 64, 1, Math.PI * 0.15, Math.PI * 0.7), mat(new THREE.Color("#ffffff"), 0.55));
    out.push(shine);
  } else if (era === "flat") {
    for (let k = 0; k < 4; k++) {
      const block = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), mat(color2, 0.6));
      const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
      const d = r * Math.SQRT2 * 0.72;
      block.position.set(Math.cos(a) * d, Math.sin(a) * d, -0.05);
      out.push(block);
    }
  } else if (era === "neon") {
    const hex2 = new THREE.Mesh(new THREE.RingGeometry(r + 0.5, r + 0.62, 6, 1), mat(color2, 0.8));
    hex2.rotation.z = Math.PI / 6;
    out.push(hex2);
    spin.push(hex2);
  }
  // year ticks around the gate, like a clock face
  const ticks = new THREE.Group();
  for (let k = 0; k < 12; k++) {
    const tick = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.7), mat(color, 0.6));
    const a = (k / 12) * Math.PI * 2;
    tick.position.set(Math.cos(a) * (r + 0.9), Math.sin(a) * (r + 0.9), 0);
    tick.rotation.z = a - Math.PI / 2;
    ticks.add(tick);
  }
  out.push(ticks);
  spin.push(ticks);
  if (room.wing === "future") (ring.material as THREE.MeshBasicMaterial).opacity = 0.85;
  return { out, spin };
}

export class TimeTunnel {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private gates: Gate[] = [];
  private stars: THREE.Points;
  private streaks: THREE.LineSegments;
  private streakSeeds: Float32Array;
  private raf = 0;
  private last = 0;
  private bg = new THREE.Color();
  private fogColor = new THREE.Color();
  pos = 0;
  target = 0;
  private vel = 0;
  private opts: TunnelOptions;
  private glowTex = glowTexture();
  private swirlTex = swirlTexture();
  private ray = new THREE.Raycaster();
  /** The relic under the pointer, if any. */
  hovered: RelicHit | null = null;

  constructor(private canvas: HTMLCanvasElement, opts: TunnelOptions) {
    this.opts = opts;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
    this.camera = new THREE.PerspectiveCamera(68, 1, 0.1, 400);
    this.scene.fog = new THREE.Fog(0x05071a, 20, 150);

    opts.rooms.forEach((room, i) => {
      const group = new THREE.Group();
      group.position.copy(pathPoint(i));
      const { out, spin } = gateMeshes(room, this.glowTex);
      out.forEach((o) => group.add(o));
      // the portal membrane: a faint swirling surface you fly through
      const membrane = new THREE.Mesh(
        new THREE.CircleGeometry(room.year === 2026 ? 7.8 : 6.2, eraOf(room.year) === "flat" ? 4 : eraOf(room.year) === "neon" ? 6 : 64),
        new THREE.MeshBasicMaterial({ map: this.swirlTex, color: room.palette.accent, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
      );
      if (eraOf(room.year) === "flat") membrane.rotation.z = Math.PI / 4;
      membrane.position.z = -0.1;
      group.add(membrane);
      // floating relics: one per exhibit, drifting around the gate
      const emojis = RELICS[room.year] ?? [];
      const relics: Relic[] = room.exhibits.map((ex, k) => {
        const n = room.exhibits.length;
        const a = (k / n) * Math.PI * 2 + 0.6 + i * 0.4;
        // just outside the ring, roughly in its plane, so they frame the gate instead of filling the screen
        const d = (room.year === 2026 ? 10.4 : 8.6) + (k % 2) * 0.9;
        const base = new THREE.Vector3(Math.cos(a) * d, Math.sin(a) * d * 0.75, -1 + (k % 3) * 1.2);
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: relicTexture(emojis[k] ?? "✦", ex.title[opts.lang], room.palette.accent, opts.lang), transparent: true, depthWrite: false }));
        sprite.scale.set(3.2, 3.5, 1);
        sprite.position.copy(base);
        sprite.userData = { year: room.year, exhibit: k };
        group.add(sprite);
        return { sprite, base, phase: k * 1.7 + i, exhibit: k };
      });
      const bt = badgeTexture(room, opts.lang);
      let badge: THREE.Sprite | undefined;
      if (bt) {
        badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: bt, transparent: true, depthWrite: false }));
        badge.scale.set(7, 1, 1);
        badge.position.set(0, -(room.year === 2026 ? 9.6 : 8.6), 0);
        group.add(badge);
      }
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, color: room.palette.accent, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false }));
      glow.scale.set(26, 26, 1);
      group.add(glow);
      const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(room, opts.lang), transparent: true, depthWrite: false }));
      label.scale.set(10, 2.93, 1);
      label.position.set(0, room.year === 2026 ? 10.6 : 9.2, 0);
      group.add(label);
      this.scene.add(group);
      this.gates.push({ group, spin, label, glow, room, membrane, relics, badge });
    });

    // star field along the whole tunnel
    const sp = new Float32Array(STARS * 3);
    const sc = new Float32Array(STARS * 3);
    const total = (opts.rooms.length + 2) * SPACING;
    for (let i = 0; i < STARS; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = 9 + Math.random() * 45;
      const z = 30 - Math.random() * total;
      const c = pathPoint(-z / SPACING);
      sp.set([c.x + Math.cos(a) * d, c.y + Math.sin(a) * d, z], i * 3);
      const tint = new THREE.Color(Math.random() < 0.15 ? 0xffd23f : Math.random() < 0.3 ? 0x7ef9ff : 0xffffff);
      sc.set([tint.r, tint.g, tint.b], i * 3);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    sg.setAttribute("color", new THREE.BufferAttribute(sc, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.55, map: this.glowTex, vertexColors: true, transparent: true, opacity: 0.95, sizeAttenuation: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.scene.add(this.stars);

    // speed streaks, recycled around the camera
    this.streakSeeds = new Float32Array(STREAKS * 3);
    for (let i = 0; i < STREAKS; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = 3 + Math.random() * 22;
      this.streakSeeds.set([Math.cos(a) * d, Math.sin(a) * d, -Math.random() * 120], i * 3);
    }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(STREAKS * 6), 3));
    this.streaks = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.scene.add(this.streaks);

    this.resize();
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep gates readable on narrow phones
    this.camera.fov = w / h < 0.8 ? 88 : 68;
    const shift = w > 900 ? this.opts.shift ?? 0 : 0;
    if (shift) this.camera.setViewOffset(w, h, -shift * w, 0, w, h);
    else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
  }

  setTarget(p: number) {
    this.target = Math.max(0, Math.min(this.gates.length - 1, p));
  }

  jumpTo(p: number) {
    this.pos = this.target = Math.max(0, Math.min(this.gates.length - 1, p));
    this.vel = 0;
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  get running() {
    return this.raf !== 0;
  }

  start() {
    if (this.raf) return;
    this.last = performance.now();
    const loop = (now: number) => {
      // rAF timestamps can be slightly older than performance.now(): never step backwards in time.
      const dt = Math.max(0, Math.min(0.05, (now - this.last) / 1000));
      this.last = now;
      this.update(dt, now / 1000);
      this.renderer.render(this.scene, this.camera);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  private update(dt: number, t: number) {
    // critically-damped spring toward the target year
    const k = this.opts.reduceMotion ? 10 : 4.2;
    const prev = this.pos;
    this.pos += (this.target - this.pos) * (1 - Math.exp(-k * dt));
    if (Math.abs(this.target - this.pos) < 0.0005) this.pos = this.target;
    this.pos = Math.max(0, Math.min(this.gates.length - 1, this.pos));
    this.vel = dt > 0 ? (this.pos - prev) / dt : 0;
    const speed = Math.abs(this.vel);

    // camera rides the path, looking a little ahead, stopping 17.5 units before the gate
    const camAt = this.pos - 17.5 / SPACING;
    const cam = pathPoint(camAt);
    const look = pathPoint(this.pos + 0.6);
    this.camera.position.copy(cam);
    this.camera.lookAt(look);
    if (!this.opts.reduceMotion) this.camera.rotateZ(Math.sin(t * 0.3) * 0.02 + Math.max(-0.12, Math.min(0.12, this.vel * 0.01)));

    // background and fog blend between the palettes of the two nearest rooms
    const i0 = Math.floor(this.pos), i1 = Math.min(this.gates.length - 1, i0 + 1), f = this.pos - i0;
    const r0 = this.gates[i0].room.palette, r1 = this.gates[i1].room.palette;
    this.bg.set(r0.bg[0]).lerp(new THREE.Color(r1.bg[0]), f).multiplyScalar(0.85);
    this.scene.background = this.bg;
    this.fogColor.copy(this.bg);
    (this.scene.fog as THREE.Fog).color = this.fogColor;

    // gates: spin, pulse when near, fade labels of far gates
    this.gates.forEach((g, i) => {
      const d = Math.abs(i - this.pos);
      const s = this.opts.reduceMotion ? 0 : dt;
      g.spin.forEach((o, j) => (o.rotation.z += s * (j % 2 ? -0.25 : 0.35) * (g.room.year === 2026 ? 2 : 1)));
      (g.label.material as THREE.SpriteMaterial).opacity = d < 0.6 ? Math.max(0, (d - 0.25) * 2.8) : Math.max(0, 1 - (d - 0.6) * 0.6);
      (g.glow.material as THREE.SpriteMaterial).opacity = 0.1 + 0.25 * Math.max(0, 1 - d);
      if (g.room.twist && !this.opts.reduceMotion) g.group.position.x = pathPoint(i).x + (Math.random() < 0.03 ? (Math.random() - 0.5) * 0.8 : 0);
      // far gates are hidden to keep the frame rate high
      g.group.visible = d < 9;
      if (!g.group.visible) return;
      const mm = g.membrane.material as THREE.MeshBasicMaterial;
      mm.opacity = 0.08 + 0.22 * Math.max(0, 1 - Math.abs(d - 0.5));
      if (!this.opts.reduceMotion) g.membrane.rotation.z += dt * 0.4;
      const near = Math.max(0, 1 - Math.max(0, d - 0.3) * 0.55);
      g.relics.forEach((r) => {
        const hot = this.hovered && this.hovered.year === g.room.year && this.hovered.exhibit === r.exhibit;
        const bob = this.opts.reduceMotion ? 0 : Math.sin(t * 0.9 + r.phase) * 0.6;
        const drift = this.opts.reduceMotion ? 0 : t * 0.05;
        const a = Math.atan2(r.base.y / 0.75, r.base.x) + drift;
        const d2 = Math.hypot(r.base.x, r.base.y / 0.75);
        r.sprite.position.set(Math.cos(a) * d2, Math.sin(a) * d2 * 0.75 + bob, r.base.z);
        const s = hot ? 4.2 : 3.2;
        r.sprite.scale.x += (s - r.sprite.scale.x) * 0.2;
        r.sprite.scale.y = r.sprite.scale.x * 1.095;
        (r.sprite.material as THREE.SpriteMaterial).opacity = near;
        (r.sprite.material as THREE.SpriteMaterial).rotation = this.opts.reduceMotion ? 0 : Math.sin(t * 0.6 + r.phase) * 0.08;
      });
      if (g.badge) (g.badge.material as THREE.SpriteMaterial).opacity = near * 0.95;
    });

    // speed streaks: visible only while travelling
    const pos = this.streaks.geometry.getAttribute("position") as THREE.BufferAttribute;
    const len = this.opts.reduceMotion ? 0 : Math.min(40, speed * 9);
    const base = cam.z;
    for (let i = 0; i < STREAKS; i++) {
      let z = this.streakSeeds[i * 3 + 2] + base;
      // recycle streaks that fell behind the camera
      if (z > base + 5) {
        this.streakSeeds[i * 3 + 2] -= 120;
        z -= 120;
      }
      const c = pathPoint(-z / SPACING);
      const x = c.x + this.streakSeeds[i * 3], y = c.y + this.streakSeeds[i * 3 + 1];
      pos.setXYZ(i * 2, x, y, z);
      pos.setXYZ(i * 2 + 1, x, y, z + len);
    }
    pos.needsUpdate = true;
    (this.streaks.material as THREE.LineBasicMaterial).opacity = Math.min(0.8, speed * 0.35);
    if (!this.opts.reduceMotion) this.camera.fov += ((this.camera.aspect < 0.8 ? 88 : 68) + Math.min(14, speed * 4) - this.camera.fov) * 0.1;
    this.camera.updateProjectionMatrix();

    this.opts.onMove?.(this.pos, speed);
  }

  /** Which relic is under this canvas point (normalised device coords)? */
  pick(ndcX: number, ndcY: number): RelicHit | null {
    this.ray.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const candidates = this.gates.filter((g) => g.group.visible && Math.abs(this.gates.indexOf(g) - this.pos) < 2.5).flatMap((g) => g.relics.map((r) => r.sprite));
    const hit = this.ray.intersectObjects(candidates, false)[0];
    this.hovered = hit ? (hit.object.userData as RelicHit) : null;
    return this.hovered;
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose?.();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => {
        (x as THREE.MeshBasicMaterial).map?.dispose();
        x.dispose();
      });
    });
    this.glowTex.dispose();
    this.swirlTex.dispose();
    this.renderer.dispose();
  }
}
