import en from "../../messages/en.json";
import fr from "../../messages/fr.json";
import de from "../../messages/de.json";

export type Locale = "en" | "fr" | "de";
export type Messages = typeof en;
export const localeNames: Record<Locale, string> = { en: "English", fr: "Français", de: "Deutsch" };

export function getMessages(locale: Locale) {
  return locale === "fr" ? fr : locale === "de" ? de : en;
}
