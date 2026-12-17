export type Locale = "en" | "ru";

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALES: Locale[] = ["en", "ru"];

export const LOCALE_LABEL: Record<Locale, string> = {
  en: "EN",
  ru: "RU",
};
