import en from "./en.json";
import es from "./es.json";

export const resources = {
  en: { translation: en },
  es: { translation: es },
} as const;

export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
] as const;
