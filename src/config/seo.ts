import type { Metadata } from "next";
import type { Locale } from "@/i18n/messages";
import { siteConfig } from "@/config/site";

export function getLocalizedAlternates(locale: Locale, segments: readonly string[] = []): Metadata["alternates"] | undefined {
  if (!siteConfig.publicOrigin) return undefined;

  const suffix = segments.length ? `${segments.join("/")}/` : "";
  const pathFor = (language: Locale) => `/${language}/${suffix}`;
  return {
    canonical: pathFor(locale),
    languages: {
      en: pathFor("en"),
      fr: pathFor("fr"),
      de: pathFor("de"),
      "x-default": pathFor("en"),
    },
  };
}
