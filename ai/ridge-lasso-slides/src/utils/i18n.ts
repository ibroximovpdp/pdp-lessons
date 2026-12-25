import { Lang } from "../types/presentation";

export const FEATURE_LABELS: Record<string, { uz: string; en: string; unitUz: string; unitEn: string }> = {
  area: { uz: "Uy maydoni", en: "House area", unitUz: "m²", unitEn: "m²" },
  rooms: { uz: "Xonalar soni", en: "Rooms", unitUz: "ta", unitEn: "rooms" },
  location: { uz: "Joylashuv balli", en: "Location score", unitUz: "/10", unitEn: "/10" },
  age: { uz: "Uy yoshi", en: "House age", unitUz: "yil", unitEn: "yrs" },
  condition: { uz: "Uy holati", en: "Condition", unitUz: "/10", unitEn: "/10" },
  garden: { uz: "Bog' maydoni", en: "Garden size", unitUz: "m²", unitEn: "m²" },
  noise: { uz: "Shovqin (tasodifiy)", en: "Synthetic noise", unitUz: "σ", unitEn: "σ" },
};

export const INSTRUMENT_LABELS: Record<string, { uz: string; en: string }> = {
  area: { uz: "Bas gitara", en: "Bass" },
  rooms: { uz: "Baraban", en: "Drums" },
  location: { uz: "Vokal", en: "Vocals" },
  age: { uz: "Sintezator", en: "Synth" },
  condition: { uz: "Gitara", en: "Guitar" },
  garden: { uz: "Pianino", en: "Piano" },
  noise: { uz: "Fon shovqini", en: "Room Noise" },
};

export function t(lang: Lang, uz: string, en: string): string {
  return lang === "uz" ? uz : en;
}
