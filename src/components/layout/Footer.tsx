import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
  BriefcaseBusiness,
  Camera,
  Play,
  UsersRound,
} from "lucide-react";
import { courses } from "@/data/courses";
import { siteConfig } from "@/config/site";
import { socialLinks, type SocialPlatform } from "@/config/social";
import type { Locale, Messages } from "@/i18n/messages";

const socialIcons = {
  facebook: UsersRound,
  instagram: Camera,
  linkedin: BriefcaseBusiness,
  youtube: Play,
} satisfies Record<SocialPlatform, typeof UsersRound>;
const socialLabels: Record<SocialPlatform, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
};

export function Footer({ locale, messages }: { locale: Locale; messages: Messages }) {
  const p = (path: string) => `/${locale}/${path}`;

  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-main">
          <div className="footer-brand-block">
            <a className="footer-brand-mark" href={p("")} aria-label={`${siteConfig.shortName} ${messages.nav.home}`}>
              <Image src="/images/branding/SHOL-HOLA.png" alt="" width={180} height={180} />
            </a>
            <p className="footer-tagline">{messages.footer.tagline}</p>
            <a className="footer-about-link" href={p("about/")}>
              {messages.footer.aboutLink}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <nav className="footer-column" aria-label={messages.nav.courses}>
            <h2>{messages.nav.courses}</h2>
            {courses.map((course) => (
              <a key={course.slug} href={p(`courses/${course.slug}/`)}>
                {messages.home.courses.names[course.slug]}
              </a>
            ))}
          </nav>

          <nav className="footer-column" aria-label={messages.nav.services}>
            <h2>{messages.footer.servicesTitle}</h2>
            <a href={p("teacher-training/")}>{messages.nav.training}</a>
            <a href={p("teacher-outsourcing/")}>{messages.nav.outsourcing}</a>
            <a href={p("admissions/")}>{messages.nav.apply}</a>
          </nav>

          <div className="footer-contact-column">
            <h2>{messages.nav.contact}</h2>
            <address className="footer-contact-row">
              <MapPin size={17} aria-hidden="true" />
              <span>{siteConfig.address}</span>
            </address>
            <a className="footer-contact-row" href={siteConfig.phoneHref}>
              <Phone size={17} aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
            <a className="footer-contact-row" href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={17} aria-hidden="true" />
              <span>{messages.footer.whatsapp}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <div className="footer-social">
              <h3>{messages.footer.socialTitle}</h3>
              <div className="footer-social-list">
                {socialLinks.map(({ platform, url }) => {
                  const Icon = socialIcons[platform];
                  const label = socialLabels[platform];
                  return url ? (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${messages.footer.visitSocial} ${label}`}
                      title={`${messages.footer.visitSocial} ${label}`}
                    >
                      <Icon size={19} aria-hidden="true" />
                      <span>{label}</span>
                    </a>
                  ) : (
                    <span
                      key={platform}
                      className="footer-social-placeholder"
                      role="img"
                      aria-label={`${label}. ${messages.footer.socialPending}`}
                      title={`${label} — ${messages.footer.socialPending}`}
                    >
                      <Icon size={19} aria-hidden="true" />
                      <span>{label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {siteConfig.name}</p>
          <nav aria-label={messages.footer.legalNavigation}>
            <a href={p("privacy/")}>{messages.footer.privacy}</a>
            <a href={p("terms/")}>{messages.footer.terms}</a>
            <a href={p("faq/")}>{messages.footer.faq}</a>
          </nav>
          <span className="footer-location">{siteConfig.address}</span>
        </div>
      </div>
    </footer>
  );
}
