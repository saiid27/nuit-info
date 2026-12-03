import type { Lang, Tour, Trait } from "./types";
import { TRAITS } from "./data/endings";

type Path = { year: number; trait: Trait }[];

/** Draws a 1200×630 souvenir ticket (social-card size) and returns it as a PNG blob. */
export async function drawTicket(opts: { tour: Tour; lang: Lang; profile: string; path: Path; crystals: number; brand: string; tagline: string }) {
  const { tour, lang, profile, path, crystals, brand, tagline } = opts;
  await document.fonts?.ready;
  const W = 1200, H = 630;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const rtl = lang === "ar";
  const display = rtl ? "Cairo" : "Fraunces Variable";
  const ui = rtl ? "Cairo" : "Space Grotesk Variable";

  // night sky
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#05071a");
  bg.addColorStop(1, "#101a4d");
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 160; i++) {
    g.fillStyle = `rgba(255,255,255,${Math.random() * 0.7})`;
    g.fillRect(Math.random() * W, Math.random() * H, 1.6, 1.6);
  }
  // moon

  // ticket body
  const x0 = 60, y0 = 70, w = 1080, h = 490;
  g.fillStyle = "rgba(0,0,0,0.45)";
  g.strokeStyle = tour.color;
  g.lineWidth = 3;
  g.beginPath();
  g.roundRect(x0, y0, w, h, 28);
  g.fill();
  g.stroke();
  g.fillStyle = "#ffd23f";
  g.beginPath();
  g.arc(x0 + w - 125, y0 + 105, 30, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#0b0f26";
  g.beginPath();
  g.arc(x0 + w - 112, y0 + 96, 26, 0, Math.PI * 2);
  g.fill();
  // perforation
  g.setLineDash([10, 10]);
  g.beginPath();
  g.moveTo(x0 + w - 250, y0 + 20);
  g.lineTo(x0 + w - 250, y0 + h - 20);
  g.stroke();
  g.setLineDash([]);

  g.direction = rtl ? "rtl" : "ltr";
  g.textAlign = rtl ? "right" : "left";
  const tx = rtl ? x0 + w - 290 : x0 + 40;
  g.fillStyle = tour.color;
  g.font = `600 24px ${ui}`;
  g.fillText(brand.toUpperCase(), tx, y0 + 60);
  g.fillStyle = "#ffffff";
  g.font = `700 62px ${display}`;
  g.fillText(tour.title[lang], tx, y0 + 140, 740);
  g.fillStyle = "#cfd5f2";
  g.font = `400 26px ${ui}`;
  g.fillText(tagline, tx, y0 + 190, 740);
  g.fillStyle = path.length ? TRAITS[topTrait(path)].color : "#ffffff";
  g.font = `700 40px ${display}`;
  g.fillText(profile, tx, y0 + 260, 740);

  // timeline of decisions
  const lx = x0 + 40, lw = 740, ly = y0 + 360;
  g.strokeStyle = "rgba(255,255,255,0.3)";
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(lx, ly);
  g.lineTo(lx + lw, ly);
  g.stroke();
  g.fillStyle = "#ffd23f";
  g.fillRect(lx + lw / 2 - 2, ly - 18, 4, 36);
  tour.stops.forEach((s) => {
    const k = (s.year - 2006) / 40;
    const px = rtl ? lx + lw - k * lw : lx + k * lw;
    const p = path.find((q) => q.year === s.year);
    g.fillStyle = p ? TRAITS[p.trait].color : "rgba(255,255,255,0.55)";
    g.beginPath();
    g.arc(px, ly, p ? 12 : 5, 0, Math.PI * 2);
    g.fill();
    if (p) {
      g.strokeStyle = "#ffffff";
      g.lineWidth = 2;
      g.stroke();
    }
  });
  g.fillStyle = "#cfd5f2";
  g.font = `500 20px ui-monospace, Menlo, monospace`;
  g.textAlign = "left";
  g.direction = "ltr";
  g.fillText(rtl ? "2046" : "2006", lx, ly + 44);
  g.textAlign = "right";
  g.fillText(rtl ? "2006" : "2046", lx + lw, ly + 44);

  // stub
  g.textAlign = "center";
  g.fillStyle = tour.color;
  g.font = `800 110px ${display}`;
  g.fillText(String(crystals), x0 + w - 125, y0 + 290);
  g.fillStyle = "#ffffff";
  g.font = `500 22px ${ui}`;
  g.direction = rtl ? "rtl" : "ltr";
  g.fillText(lang === "fr" ? "cristaux" : lang === "en" ? "crystals" : "بلّورات", x0 + w - 125, y0 + 330);
  g.font = `500 18px ui-monospace, Menlo, monospace`;
  g.fillStyle = "#9aa3c7";
  g.fillText("2006 ⟶ 2046", x0 + w - 125, y0 + h - 40);

  return new Promise<Blob>((res) => c.toBlob((b) => res(b!), "image/png"));
}

function topTrait(path: Path): Trait {
  const c: Record<Trait, number> = { curious: 0, care: 0, build: 0 };
  path.forEach((p) => c[p.trait]++);
  return (Object.keys(c) as Trait[]).sort((a, b) => c[b] - c[a])[0];
}

type ShareNav = Navigator & { canShare?: (d: unknown) => boolean };
export const canShareFiles = () => {
  try {
    return !!(navigator as ShareNav).canShare?.({ files: [new File([""], "t.png", { type: "image/png" })] });
  } catch {
    return false;
  }
};

export async function share(blob: Blob, name: string, title: string) {
  try {
    await navigator.share({ files: [new File([blob], name, { type: "image/png" })], title });
  } catch {
    /* cancelled or unsupported: nothing to do */
  }
}

export function download(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
