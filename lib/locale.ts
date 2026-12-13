import { i18n, type Locale } from "@/i18n-config";

const isLocale = (value: string): value is Locale =>
  (i18n.locales as readonly string[]).includes(value);

/** Picks the first supported locale from the browser's preferred languages. */
export function pickLocale(languages: readonly string[]): Locale {
  for (const language of languages) {
    const primary = language.split("-")[0]?.toLowerCase() ?? "";
    if (isLocale(primary)) return primary;
  }
  return i18n.defaultLocale;
}
