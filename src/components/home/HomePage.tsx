import Image from "next/image";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  Globe2,
  Hotel,
  Languages,
  MapPin,
  Monitor,
  Snowflake,
  UsersRound,
  Wifi,
} from "lucide-react";
import { Globe } from "@/components/globe/Globe";
import { LearningJourney } from "@/components/academics/LearningJourney";
import { LanguageCourseCard } from "@/components/home/LanguageCourseCard";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { courses } from "@/data/courses";
import type { Locale, Messages } from "@/i18n/messages";

const benefitIcons = [GraduationCap, BriefcaseBusiness, Globe2] as const;
const formatIcons = [Building2, Monitor, UsersRound] as const;
const reasonIcons = [Languages, MapPin, Monitor, Wifi, Hotel] as const;
const campusIcons = [Wifi, Snowflake, Hotel] as const;

export function HomePage({ locale, messages }: { locale: Locale; messages: Messages }) {
  const p = (path: string) => `/${locale}/${path}`;
  const home = messages.home;

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{home.heroEyebrow}</p>
          <h1>{messages.hero.headline}</h1>
          <p className="hero-lead">{messages.hero.copy}</p>
          <div className="button-row">
            <a className="button button-primary" href={p("courses/")}>
              {messages.hero.explore}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="button button-secondary" href={p("admissions/")}>
              {messages.hero.apply}
            </a>
          </div>
        </div>
        <Globe pauseLabel={messages.labels.pauseGlobe} playLabel={messages.labels.playGlobe} />
      </section>

      <section className="highlights" aria-label={home.highlights.label}>
        {home.highlights.items.map(({ value, label }) => (
          <div key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <ScrollReveal>
        <section className="section welcome-section">
          <div className="welcome-copy">
            <p className="eyebrow">{home.welcome.eyebrow}</p>
            <h2>{home.welcome.title}</h2>
            <p className="editorial-lead">{home.welcome.copy}</p>
            <ul className="benefit-list">
              {home.welcome.points.map((point, index) => {
                const Icon = benefitIcons[index];
                return (
                  <li key={point}>
                    <Icon size={20} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <figure className="editorial-photo welcome-photo">
            <Image
              src="/images/languages/peer-study-at-table.webp"
              alt={home.welcome.imageAlt}
              fill
              sizes="(max-width: 820px) 100vw, 48vw"
            />
          </figure>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="section courses-section" aria-labelledby="courses-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{home.courses.eyebrow}</p>
              <h2 id="courses-title">{home.courses.title}</h2>
            </div>
            <a className="text-link" href={p("courses/")}>
              {home.courses.viewAll}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="course-grid">
            {courses.map((course, index) => (
              <LanguageCourseCard
                key={course.slug}
                course={course}
                locale={locale}
                name={home.courses.names[course.slug as keyof typeof home.courses.names]}
                description={home.courses.descriptions[course.slug as keyof typeof home.courses.descriptions]}
                imageAlt={home.courses.imageAlt[course.slug as keyof typeof home.courses.imageAlt]}
                exploreLabel={home.courses.explore}
                levelsLabel={home.courses.levels}
                styleIndex={index}
              />
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="section formats-section">
          <figure className="editorial-photo formats-photo">
            <Image
              src="/images/culture/ghana-digital-learning.webp"
              alt={home.formats.imageAlt}
              fill
              sizes="(max-width: 820px) 100vw, 45vw"
            />
          </figure>
          <div className="formats-copy">
            <p className="eyebrow">{home.formats.eyebrow}</p>
            <h2>{home.formats.title}</h2>
            <p className="editorial-lead">{home.formats.copy}</p>
            <div className="format-list">
              {home.formats.items.map(({ title, copy }, index) => {
                const Icon = formatIcons[index];
                return (
                  <article className="format-item" key={title}>
                    <Icon size={22} aria-hidden="true" />
                    <div>
                      <h3>{title}</h3>
                      <p>{copy}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="section why-section">
          <div className="why-copy">
            <p className="eyebrow">{home.why.eyebrow}</p>
            <h2>{home.why.title}</h2>
            <p>{home.why.copy}</p>
          </div>
          <div className="feature-list">
            {home.why.items.map(({ title, copy }, index) => {
              const Icon = reasonIcons[index];
              return (
                <article className="feature" key={title}>
                  <Icon size={23} aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <LearningJourney locale={locale} messages={home.journey} />
      </ScrollReveal>

      <ScrollReveal>
        <section className="section campus-section">
          <div className="campus-copy">
            <p className="eyebrow">{home.campus.eyebrow}</p>
            <h2>{home.campus.title}</h2>
            <p className="editorial-lead">{home.campus.copy}</p>
          </div>
          <div className="campus-facts">
            {home.campus.facts.map(({ title, copy }, index) => {
              const Icon = campusIcons[index];
              return (
                <article className="campus-fact" key={title}>
                  <Icon size={22} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="section services-section">
          <div className="services-intro">
            <p className="eyebrow">{home.services.eyebrow}</p>
            <h2>{home.services.title}</h2>
            <p className="editorial-lead">{home.services.copy}</p>
            <figure className="editorial-photo services-photo">
              <Image
                src="/images/services/professional-communication.webp"
                alt={home.services.imageAlt}
                fill
                sizes="(max-width: 820px) 100vw, 40vw"
              />
            </figure>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <GraduationCap size={27} aria-hidden="true" />
              <h3>{home.services.trainingTitle}</h3>
              <p>{home.services.trainingCopy}</p>
              <a href={p("teacher-training/")}>
                {home.services.trainingLink}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
            <article className="service-card">
              <UsersRound size={27} aria-hidden="true" />
              <h3>{home.services.outsourcingTitle}</h3>
              <p>{home.services.outsourcingCopy}</p>
              <a href={p("teacher-outsourcing/")}>
                {home.services.outsourcingLink}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="opportunities-section">
          <figure className="opportunities-photo">
            <Image
              src="/images/languages/cafe-learning-conversation.webp"
              alt={home.opportunities.imageAlt}
              fill
              sizes="(max-width: 820px) 100vw, 44vw"
            />
          </figure>
          <div className="opportunities-copy">
            <p className="eyebrow">{home.opportunities.eyebrow}</p>
            <h2>{home.opportunities.title}</h2>
            <p>{home.opportunities.copy}</p>
            <a className="text-link" href={p("about/")}>
              {messages.nav.about}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </ScrollReveal>

      <section className="final-cta">
        <p className="eyebrow">{home.cta.eyebrow}</p>
        <h2>{home.cta.title}</h2>
        <div className="button-row">
          <a className="button button-primary" href={p("admissions/")}>
            {home.cta.apply}
          </a>
          <a className="button button-light" href={p("contact/")}>
            {home.cta.contact}
          </a>
        </div>
      </section>
    </>
  );
}
