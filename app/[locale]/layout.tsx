import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { LocaleDocument } from "@/components/shared/LocaleDocument";
import { getMessages, type Locale } from "@/i18n/messages";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }, { locale: "de" }];
}

export function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return params.then(({ locale }) => {
    if (!["en", "fr", "de"].includes(locale)) return {};
    const messages = getMessages(locale as Locale);
    return {
      title: `SHOL — ${messages.hero.headline}`,
      description: messages.hero.copy,
      alternates: {
        canonical: `https://example.invalid/${locale}/`,
        languages: { en: "/en/", fr: "/fr/", de: "/de/", "x-default": "/en/" },
      },
    };
  });
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!["en", "fr", "de"].includes(locale)) notFound();
  const messages = getMessages(locale as Locale);

  return (
    <>
      <LocaleDocument locale={locale as Locale}/>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar locale={locale as Locale} messages={messages} />
      <main id="main-content">{children}</main>
      <Footer locale={locale as Locale} messages={messages} />
      <WhatsAppButton locale={locale as Locale} label={messages.labels.whatsapp} />
    </>
  );
}
