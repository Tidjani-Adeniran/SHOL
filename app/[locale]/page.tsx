import { HomePage } from "@/components/home/HomePage";
import { getMessages, type Locale } from "@/i18n/messages";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <HomePage locale={locale as Locale} messages={getMessages(locale as Locale)} />;
}
