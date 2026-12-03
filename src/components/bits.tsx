import { Brain, Heart, Globe2, MessageCircle, Rocket, Code2, Moon, Gamepad2, Building2, Sun, Cpu, FlaskConical, Stethoscope, Leaf, Users, Palette, Sparkles } from "lucide-react";
import type { ExhibitKind, Tour } from "../types";

export function TourIcon({ icon, size = 22 }: { icon: Tour["icon"]; size?: number }) {
  const I = { brain: Brain, heart: Heart, globe: Globe2, message: MessageCircle, rocket: Rocket, code: Code2, moon: Moon, gamepad: Gamepad2, city: Building2, sparkle: Sparkles, sun: Sun }[icon];
  return <I size={size} aria-hidden />;
}

export function KindIcon({ kind, size = 18 }: { kind: ExhibitKind; size?: number }) {
  const I = { ai: Sparkles, tech: Cpu, science: FlaskConical, space: Rocket, health: Stethoscope, planet: Leaf, society: Users, culture: Palette }[kind];
  return <I size={size} aria-hidden />;
}

export const fmt = (n: number, lang: string) => n.toLocaleString(lang === "ar" ? "ar-u-nu-latn" : lang);
