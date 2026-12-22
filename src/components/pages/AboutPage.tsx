import Image from "next/image";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Globe2,
  GraduationCap,
  Hotel,
  Languages,
  Lightbulb,
  MessageCircle,
  MessagesSquare,
  Monitor,
  Snowflake,
  Target,
  Wifi,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { siteConfig } from "@/config/site";
import { courses } from "@/data/courses";
import type { Locale, Messages } from "@/i18n/messages";

const pillarIcons = [MessagesSquare, Globe2, Monitor] as const;
const methodIcons = [BookOpen, Languages, MessageCircle, Lightbulb] as const;
const serviceIcons = [BookOpen, GraduationCap, Building2] as const;
const strengthIcons = [Languages, GraduationCap, Monitor, Snowflake, Wifi, Hotel, BookOpen] as const;
const servicePaths = ["courses/", "teacher-training/", "teacher-outsourcing/"] as const;
const greetingLanguages: Record<string, string> = {
  english: "en",
  french: "fr",
  german: "de",
  spanish: "es",
  dutch: "nl",
  italian: "it",
  japanese: "ja",
  arabic: "ar",
};

export function AboutPage({ locale, messages }: { locale: Locale; messages: Messages }) {
  const copy = messages.aboutPage;

  return (
    <article className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <p className="about-eyebrow">{copy.hero.eyebrow}</p>
            <h1 id="about-title">{copy.hero.title}</h1>
            <p className="about-hero-lead">{copy.hero.copy}</p>
            <p className="about-hero-slogan">{messages.footer.tagline}</p>
            <a className="button button-light" href={`/${locale}/courses/`}>
              {copy.hero.cta}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <figure className="about-hero-photo">
            <Image
              src="/images/languages/cafe-language-conversation.webp"
              alt={copy.hero.imageAlt}
              fill
              preload
              sizes="(max-width: 900px) 100vw, 52vw"
            />
          </figure>
        </div>
      </section>

      <ScrollReveal className="about-reveal">
        <section className="about-story" aria-labelledby="about-story-title">
          <div className="about-container about-story-inner">
            <figure className="about-editorial-photo about-story-photo">
              <Image
                src="/images/culture/ghana-digital-learning.webp"
                alt={copy.story.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 46vw"
              />
            </figure>
            <div className="about-editorial-copy">
              <p className="eyebrow">{copy.story.eyebrow}</p>
              <h2 id="about-story-title">{copy.story.title}</h2>
              <p>{copy.story.copy}</p>
              <p className="about-location">
                <Building2 size={18} aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="about-reveal">
        <section className="about-identity" aria-labelledby="about-identity-title">
          <div className="about-container about-identity-inner">
            <div className="about-editorial-copy">
              <p className="eyebrow">{copy.identity.eyebrow}</p>
              <h2 id="about-identity-title">{copy.identity.title}</h2>
              <p>{copy.identity.copy}</p>
              <ul className="about-pillar-list">
                {copy.identity.pillars.map((pillar, index) => {
                  const Icon = pillarIcons[index] ?? CheckCircle2;
                  return (
                    <li key={pillar.title}>
                      <Icon size={21} aria-hidden="true" />
                      <div>
                        <h3>{pillar.title}</h3>
                        <p>{pillar.copy}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <figure className="about-editorial-photo about-identity-photo">
              <Image
                src="/images/languages/peer-study-at-table.webp"
                alt={copy.identity.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 46vw"
              />
            </figure>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="about-reveal">
        <section className="about-mission-vision" aria-labelledby="about-mission-vision-title">
          <div className="about-container">
            <div className="about-section-heading">
              <p className="eyebrow">{copy.missionVision.eyebrow}</p>
              <h2 id="about-mission-vision-title">{copy.missionVision.title}</h2>
            </div>
            <p className="about-approval-note">{copy.missionVision.approvalNote}</p>
            <div className="about-mission-vision-grid">
              <article>
                <Target size={25} aria-hidden="true" />
                <p className="about-small-label">{copy.missionVision.missionTitle}</p>
                <p>{copy.missionVision.missionCopy}</p>
              </article>
              <article>
                <Globe2 size={25} aria-hidden="true" />
                <p className="about-small-label">{copy.missionVision.visionTitle}</p>
                <p>{copy.missionVision.visionCopy}</p>
              </article>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="about-reveal">
        <section className="about-philosophy" aria-labelledby="about-philosophy-title">
          <div className="about-container about-philosophy-inner">
            <div className="about-philosophy-copy">
              <p className="eyebrow">{copy.philosophy.eyebrow}</p>
              <h2 id="about-philosophy-title">{copy.philosophy.title}</h2>
              <p>{copy.philosophy.copy}</p>
              <p className="about-method-note">{copy.philosophy.methodsNote}</p>
              <ol className="about-method-list">
                {copy.philosophy.items.map((method, index) => {
                  const Icon = methodIcons[index] ?? BookOpen;
                  return (
                    <li key={method.name}>
                      <span className="about-method-number">0{index + 1}</span>
                      <Icon size={21} aria-hidden="true" />
                      <div>
                        <div className="about-method-heading">
                          <h3>{method.name}</h3>
                          <span>{method.status}</span>
                        </div>
                        <p className="about-method-expansion">{method.expansion}</p>
                        <p>{method.copy}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
            <figure className="about-editorial-photo about-philosophy-photo">
              <div className="about-philosophy-image">
                <Image
                  src="/images/languages/collaborative-learning.webp"
                  alt={copy.philosophy.imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 44vw"
                />
              </div>
            </figure>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="about-reveal">
        <section className="about-languages" aria-labelledby="about-languages-title">
          <div className="about-container">
            <div className="about-section-heading about-languages-heading">
              <div>
                <p className="eyebrow">{copy.languages.eyebrow}</p>
                <h2 id="about-languages-title">{copy.languages.title}</h2>
              </div>
              <p>{copy.languages.copy}</p>
            </div>
            <ul className="about-language-grid" aria-label={copy.languages.listLabel}>
              {courses.map((course) => {
                const name =
                  messages.home.courses.names[course.slug as keyof typeof messages.home.courses.names];
                return (
                  <li key={course.slug}>
                    <a
                      className="about-language-link"
                      href={`/${locale}/courses/${course.slug}/`}
                      aria-label={`${copy.languages.explore} ${name}`}
                      style={{ "--language-accent": course.accent } as CSSProperties}
                    >
                      <span
                        className="about-language-greeting"
                        dir={course.rtl ? "rtl" : "ltr"}
                        lang={greetingLanguages[course.slug] ?? "en"}
                      >
                        {course.greeting}
                      </span>
                      <span className="about-language-details">
                        <strong>{name}</strong>
                        <span>
                          {copy.languages.explore}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="about-reveal">
        <section className="about-services" aria-labelledby="about-services-title">
          <div className="about-container">
            <div className="about-section-heading">
              <p className="eyebrow">{copy.services.eyebrow}</p>
              <h2 id="about-services-title">{copy.services.title}</h2>
              <p>{copy.services.copy}</p>
            </div>
            <div className="about-service-grid">
              {copy.services.items.map((service, index) => {
                const Icon = serviceIcons[index] ?? Building2;
                const path = servicePaths[index] ?? "contact/";
                return (
                  <article className="about-service" key={service.title}>
                    <figure>
                      <Image
                        src={
                          index === 0
                            ? "/images/languages/digital-study-group.webp"
                            : index === 1
                              ? "/images/services/professional-communication.webp"
                              : "/images/languages/team-learning-table.webp"
                        }
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 900px) 100vw, 33vw"
                      />
                    </figure>
                    <div className="about-service-copy">
                      <span className="about-service-index">0{index + 1}</span>
                      <Icon size={22} aria-hidden="true" />
                      <h3>{service.title}</h3>
                      <p>{service.copy}</p>
                      <a href={`/${locale}/${path}`}>
                        {service.cta}
                        <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="about-reveal">
        <section className="about-why" aria-labelledby="about-why-title">
          <div className="about-container about-why-inner">
            <div className="about-why-intro">
              <p className="eyebrow">{copy.why.eyebrow}</p>
              <h2 id="about-why-title">{copy.why.title}</h2>
              <p>{copy.why.copy}</p>
              <p className="about-schedule-note">{copy.why.scheduleNote}</p>
            </div>
            <ul className="about-strength-list">
              {copy.why.points.map((point, index) => {
                const Icon = strengthIcons[index] ?? CheckCircle2;
                return (
                  <li key={point.title}>
                    <Icon size={21} aria-hidden="true" />
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.copy}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="about-reveal">
        <section className="about-commitment" aria-labelledby="about-commitment-title">
          <div className="about-container about-commitment-inner">
            <p className="about-eyebrow">{copy.commitment.eyebrow}</p>
            <h2 id="about-commitment-title">{copy.commitment.title}</h2>
            <p>{copy.commitment.copy}</p>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="about-reveal">
        <section className="about-final-cta" aria-labelledby="about-final-cta-title">
          <div className="about-container about-final-cta-inner">
            <div>
              <p className="eyebrow">{copy.cta.eyebrow}</p>
              <h2 id="about-final-cta-title">{copy.cta.title}</h2>
              <p>{copy.cta.copy}</p>
            </div>
            <div className="about-final-cta-actions">
              <a className="button button-primary" href={`/${locale}/courses/`}>
                {copy.cta.courses}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="button about-final-cta-outline" href={`/${locale}/contact/`}>
                {copy.cta.contact}
              </a>
              <a className="button about-final-cta-outline" href={`/${locale}/admissions/`}>
                {copy.cta.apply}
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </article>
  );
}
