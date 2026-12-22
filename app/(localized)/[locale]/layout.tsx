import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { getMessages, type Locale } from "@/i18n/messages";
import { siteConfig } from "@/config/site";
import { getLocalizedAlternates } from "@/config/seo";
import { fontClassName } from "../../fonts";
import "../../globals.css";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }, { locale: "de" }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!["en", "fr", "de"].includes(locale)) return {};

  const messages = getMessages(locale as Locale);
  const alternates = getLocalizedAlternates(locale as Locale);
  return {
    ...(siteConfig.publicOrigin ? { metadataBase: new URL(siteConfig.publicOrigin) } : {}),
    title: `SHOL — ${messages.hero.headline}`,
    description: messages.hero.copy,
    icons: {
      icon: "/favicon.png",
      apple: "/favicon.png",
    },
    ...(alternates ? { alternates } : {}),
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!["en", "fr", "de"].includes(locale)) notFound();
  const messages = getMessages(locale as Locale);

  return (
    <html lang={locale} className={`${fontClassName} h-full`}>
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">{messages.labels.skipToContent}</a>
        <Navbar locale={locale as Locale} messages={messages} />
        <main id="main-content">{children}</main>
        <Footer locale={locale as Locale} messages={messages} />
        <WhatsAppButton locale={locale as Locale} label={messages.labels.whatsapp} />
      </body>
    </html>
  );
}
