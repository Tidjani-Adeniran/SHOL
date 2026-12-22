import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Globe2,
  GraduationCap,
  Hotel,
  Languages,
  Lightbulb,
  MessageCircle,
  MessagesSquare,
  Monitor,
  Quote,
  Snowflake,
  UsersRound,
  Wifi,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import type { Locale, Messages } from "@/i18n/messages";

type Copy = Messages["studentLife"];

const experienceIcons = [MessagesSquare, BookOpen, UsersRound] as const;
const activityIcons = [MessageCircle, Lightbulb, Globe2, UsersRound, BookOpen] as const;
const facilityIcons = [Wifi, Snowflake, GraduationCap, Monitor, Hotel] as const;

export function StudentLifePage({ locale, copy }: { locale: Locale; copy: Copy }) {
  const p = (path: string) => `/${locale}/${path}`;

  return (
    <article className="student-life-page">
      <section className="student-life-hero" aria-labelledby="student-life-title">
        <div className="student-life-hero-inner">
          <div className="student-life-hero-copy">
            <p className="student-life-eyebrow">{copy.hero.eyebrow}</p>
            <h1 id="student-life-title">{copy.hero.title}</h1>
            <p className="student-life-hero-lead">{copy.hero.copy}</p>
            <div className="button-row">
              <a className="button button-light" href={p("courses/")}>
                {copy.hero.coursesCta}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="button student-life-button-outline" href={p("admissions/")}>
                {copy.hero.applyCta}
              </a>
            </div>
          </div>
          <figure className="student-life-hero-photo">
            <Image
              src="/images/languages/cafe-language-conversation.webp"
              alt={copy.hero.imageAlt}
              fill
              preload
              sizes="(max-width: 820px) 100vw, 52vw"
            />
          </figure>
        </div>
      </section>

      <ScrollReveal className="student-life-reveal">
        <section className="student-life-intro" aria-labelledby="student-life-intro-title">
          <div className="student-life-container student-life-intro-inner">
            <figure className="student-life-editorial-photo student-life-life-photo">
              <Image
                src="/images/languages/peer-study-at-table.webp"
                alt={copy.life.imageAlt}
                fill
                sizes="(max-width: 820px) 100vw, 46vw"
              />
            </figure>
            <div className="student-life-editorial-copy">
              <p className="eyebrow">{copy.life.eyebrow}</p>
              <h2 id="student-life-intro-title">{copy.life.title}</h2>
              <p className="student-life-lead">{copy.life.copy}</p>
              <ul className="student-life-experience-list">
                {copy.life.points.map((point, index) => {
                  const Icon = experienceIcons[index] ?? MessagesSquare;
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
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="student-life-reveal">
        <section className="student-life-cultures" aria-labelledby="student-life-cultures-title">
          <div className="student-life-container student-life-cultures-inner">
            <div className="student-life-cultures-copy">
              <p className="eyebrow">{copy.cultures.eyebrow}</p>
              <h2 id="student-life-cultures-title">{copy.cultures.title}</h2>
              <p className="student-life-lead">{copy.cultures.copy}</p>
              <ul className="student-life-language-list" aria-label={copy.cultures.languagesLabel}>
                {copy.cultures.languages.map((language) => (
                  <li key={language}>{language}</li>
                ))}
              </ul>
            </div>
            <div className="student-life-culture-mosaic">
              <figure className="student-life-culture-primary">
                <Image
                  src="/images/languages/collaborative-learning.webp"
                  alt={copy.cultures.primaryImageAlt}
                  fill
                  sizes="(max-width: 820px) 70vw, 32vw"
                />
              </figure>
              <figure className="student-life-culture-secondary">
                <Image
                  src="/images/languages/cafe-learning-conversation.webp"
                  alt={copy.cultures.secondaryImageAlt}
                  fill
                  sizes="(max-width: 820px) 50vw, 22vw"
                />
              </figure>
              <div className="student-life-culture-quote">
                <Languages size={20} aria-hidden="true" />
                <p>{copy.cultures.motto}</p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="student-life-reveal">
        <section className="student-life-beyond" aria-labelledby="student-life-beyond-title">
          <div className="student-life-container student-life-beyond-inner">
            <figure className="student-life-editorial-photo student-life-beyond-photo">
              <Image
                src="/images/languages/digital-study-group.webp"
                alt={copy.beyond.imageAlt}
                fill
                sizes="(max-width: 820px) 100vw, 46vw"
              />
            </figure>
            <div className="student-life-editorial-copy">
              <p className="eyebrow">{copy.beyond.eyebrow}</p>
              <h2 id="student-life-beyond-title">{copy.beyond.title}</h2>
              <p className="student-life-lead">{copy.beyond.copy}</p>
              <p className="student-life-activity-note">{copy.beyond.activityNote}</p>
              <ul className="student-life-activity-list">
                {copy.beyond.activities.map((activity, index) => {
                  const Icon = activityIcons[index] ?? BookOpen;
                  return (
                    <li key={activity.title}>
                      <Icon size={19} aria-hidden="true" />
                      <div>
                        <h3>{activity.title}</h3>
                        <p>{activity.copy}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="student-life-reveal">
        <section className="student-life-environment" aria-labelledby="student-life-environment-title">
          <div className="student-life-container student-life-environment-inner">
            <div className="student-life-environment-copy">
              <p className="student-life-eyebrow">{copy.environment.eyebrow}</p>
              <h2 id="student-life-environment-title">{copy.environment.title}</h2>
              <p>{copy.environment.copy}</p>
              <ul className="student-life-facility-list">
                {copy.environment.facilities.map((facility, index) => {
                  const Icon = facilityIcons[index] ?? GraduationCap;
                  return (
                    <li key={facility.title}>
                      <Icon size={21} aria-hidden="true" />
                      <div>
                        <h3>{facility.title}</h3>
                        <p>{facility.copy}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="student-life-availability-note">{copy.environment.availabilityNote}</p>
            </div>
            <figure className="student-life-environment-photo">
              <Image
                src="/images/culture/ghana-digital-learning.webp"
                alt={copy.environment.imageAlt}
                fill
                sizes="(max-width: 820px) 100vw, 48vw"
              />
            </figure>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="student-life-reveal">
        <section className="student-life-voices" aria-labelledby="student-life-voices-title">
          <div className="student-life-container student-life-voices-inner">
            <div>
              <p className="eyebrow">{copy.voices.eyebrow}</p>
              <h2 id="student-life-voices-title">{copy.voices.title}</h2>
              <p className="student-life-lead">{copy.voices.copy}</p>
            </div>
            <div className="student-life-voices-placeholder">
              <Quote size={31} aria-hidden="true" />
              <h3>{copy.voices.placeholderTitle}</h3>
              <p>{copy.voices.placeholderCopy}</p>
              <span>{copy.voices.placeholderNote}</span>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="student-life-reveal">
        <section className="student-life-cta" aria-labelledby="student-life-cta-title">
          <div className="student-life-container student-life-cta-inner">
            <figure className="student-life-cta-photo">
              <Image
                src="/images/languages/team-learning-table.webp"
                alt={copy.cta.imageAlt}
                fill
                sizes="(max-width: 820px) 100vw, 42vw"
              />
            </figure>
            <div className="student-life-cta-copy">
              <p className="student-life-eyebrow">{copy.cta.eyebrow}</p>
              <h2 id="student-life-cta-title">{copy.cta.title}</h2>
              <p>{copy.cta.copy}</p>
              <div className="button-row">
                <a className="button button-light" href={p("courses/")}>
                  {copy.cta.coursesCta}
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a className="button student-life-button-outline" href={p("admissions/")}>
                  {copy.cta.applyCta}
                </a>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </article>
  );
}
