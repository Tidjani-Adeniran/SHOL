import { MessageCircle } from "lucide-react";
import type { Locale } from "@/i18n/messages";

export function WhatsAppButton({ locale, label }: { locale: Locale; label: string }) {
  const copy = locale === "fr" ? "Bonjour SHOL, je souhaite obtenir des informations sur vos cours de langues."
    : locale === "de" ? "Hallo SHOL, ich möchte Informationen zu Ihren Sprachkursen erhalten."
    : "Hello SHOL, I am interested in your language programmes.";
  return <a className="whatsapp-float" href={`https://wa.me/233542223107?text=${encodeURIComponent(copy)}`} target="_blank" rel="noreferrer" aria-label={label}><MessageCircle/><span>WhatsApp</span></a>;
}
