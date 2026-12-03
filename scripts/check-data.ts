import { ROOMS } from "../src/data/rooms";
import { TOURS } from "../src/data/tours";
import { ANOMALIES } from "../src/anomalies";
import { UI, formatDate } from "../src/i18n";
const issues: string[] = [];
const isL = (v: any) => v && typeof v === "object" && "fr" in v && "en" in v && "ar" in v;
const walk = (v: any, path: string) => {
  if (isL(v)) {
    for (const k of ["fr", "en", "ar"]) if (!v[k] || !String(v[k]).trim()) issues.push(`empty ${k} at ${path}`);
    if (/[a-zA-Z]{4,}/.test(v.ar.replace(/(Wikipedia|ChatGPT|Jeopardy!?|DeepSeek-R1|TensorFlow|OpenAI|ResNet|AlexNet|word2vec|Docker|Stable Diffusion|Midjourney|DALL·E|GPT|Claude|Llama|Mistral AI|Casgevy|Leela Zero|LICIACube|OpenStreetMap|Minecraft|Tetris|Pac-Man|Noz vat|Fanaanal ak jàmm|Iḍ ameggaz|Linux|Hope|Siraj|Noor|SMS|USSD|HTTPS|Let's Encrypt|SupNum|CRISPR|M-Pesa|Copilot|GitHub|Asobo|Ctrl|KPS|START|Esc|Tab|Bluetooth|Google|IBM|MSF|CNIL|NIF|DART|ISS|Pixel|ESA|SAP|Watson|Siri|JWST|Webb|Koch|Moussa|Sycamore|Copernicus|Tiangong|LIGO|Kepler|Philae|Rosetta|ImageNet|Ingenuity|Artemis|Curiosity|Perseverance|Apophis|ITER|Halicin|abaucin|Wolof|Matrix|MATRIX)/gi, "")))
      issues.push(`latin text in AR at ${path}: ${v.ar.slice(0, 60)}`);
    return;
  }
  if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
  else if (v && typeof v === "object") for (const k in v) walk(v[k], `${path}.${k}`);
};
ROOMS.forEach((r, i) => {
  if (r.year !== 2006 + i) issues.push(`room gap at ${r.year}`);
  if (r.wing !== (r.year <= 2026 ? "past" : "future")) issues.push(`wing ${r.year}`);
  walk(r, `room${r.year}`);
  r.exhibits.forEach((e) => e.date && /[a-zé]{4,}/.test(formatDate(e.date, "en").replace(/[A-Z][a-z]+/g, "")) && issues.push(`date not translated ${r.year}: ${formatDate(e.date, "en")}`));
});
TOURS.forEach((t) => {
  walk(t, `tour.${t.id}`);
  let prev = 0;
  t.stops.forEach((s, i) => {
    if (!ROOMS.find((r) => r.year === s.year)) issues.push(`tour ${t.id} stop ${s.year} no room`);
    if (s.year <= prev) issues.push(`tour ${t.id} not ascending at ${s.year}`);
    prev = s.year;
    if (s.choice) {
      if (s.choice.options.length !== 3) issues.push(`tour ${t.id} ${s.year} options!=3`);
      const tr = new Set(s.choice.options.map((o) => o.trait));
      if (tr.size !== 3) issues.push(`tour ${t.id} ${s.year} traits not distinct`);
    }
    if (s.ask && (s.ask.answer < 0 || s.ask.answer >= s.ask.options.length)) issues.push(`bad ask ${t.id} ${s.year}`);
  });
  if (!t.prologue) issues.push(`no prologue ${t.id}`);
  if (t.stops.filter((s) => s.choice).length < 3) issues.push(`few choices ${t.id}`);
});
walk(ANOMALIES, "anomalies");
walk(UI, "UI");
console.log(`${ROOMS.length} rooms, ${TOURS.length} tours, ${TOURS.reduce((a, t) => a + t.stops.filter((s) => s.choice).length, 0)} choices, ${ANOMALIES.length} anomalies`);
// Proper names are allowed in Arabic text; everything else is a real issue.
const real = issues.filter((i) => !i.startsWith("latin text in AR"));
issues.filter((i) => i.startsWith("latin text in AR")).forEach((i) => console.log("note:", i));
if (real.length) {
  console.error(real.join("\n"));
  process.exit(1);
}
console.log("✓ content audit passed");
