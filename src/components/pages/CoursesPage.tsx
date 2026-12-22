import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  GraduationCap,
  Globe2,
  Hotel,
  MonitorPlay,
  Snowflake,
  Wifi,
} from "lucide-react";
import { LanguageCourseCard } from "@/components/home/LanguageCourseCard";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CEFRPathway } from "@/components/shared/CEFRPathway";
import { publicForms } from "@/config/forms";
import { courses } from "@/data/courses";
import type { Locale, Messages } from "@/i18n/messages";

const formatIcons = [Building2, MonitorPlay, Globe2] as const;
const strengthIcons = [BookOpen, GraduationCap, MonitorPlay, Wifi, Snowflake, Hotel, Globe2] as const;
const goalIcons = [BookOpen, GraduationCap, Globe2, ArrowUpRight, Building2] as const;

export function CoursesPage({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  const copy = messages.courseCatalogue.landing;
  const home = messages.home;
  const philosophy = messages.aboutPage.philosophy;
  const strengths = messages.aboutPage.why;

  return (
    <article className="courses-page">
      <section className="courses-hero" aria-labelledby="courses-page-title">
        <div className="courses-container courses-hero-inner">
          <div className="courses-hero-copy">
            <p className="courses-eyebrow">{copy.hero.eyebrow}</p>
            <h1 id="courses-page-title">{copy.hero.title}</h1>
            <p>{copy.hero.copy}</p>
            <div className="courses-hero-actions">
              <a className="button button-primary" href="#course-catalogue">
                {copy.hero.explore}<ArrowRight aria-hidden="true" size={17} />
              </a>
              <a className="button button-light" href={publicForms.studentApplication.url} target="_blank" rel="noreferrer">
                {copy.hero.apply}<ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
          <figure className="courses-hero-image">
            <Image
              src="/images/languages/cafe-language-conversation.webp"
              alt={copy.hero.imageAlt}
              fill
              preload
              sizes="(max-width: 900px) 100vw, 48vw"
            />
          </figure>
        </div>
      </section>

      <ScrollReveal className="courses-reveal">
        <section className="courses-catalogue" id="course-catalogue" aria-labelledby="course-catalogue-title">
          <div className="courses-container">
            <div className="courses-section-heading">
              <div>
                <p className="eyebrow">{copy.catalogue.eyebrow}</p>
                <h2 id="course-catalogue-title">{copy.catalogue.title}</h2>
              </div>
              <p>{copy.catalogue.copy}</p>
            </div>
            <ul className="courses-catalogue-grid" aria-label={copy.catalogue.listLabel}>
              {courses.map((course, index) => (
                <li key={course.slug}>
                  <LanguageCourseCard
                    course={course}
                    locale={locale}
                    name={home.courses.names[course.slug]}
                    description={home.courses.descriptions[course.slug]}
                    imageAlt={home.courses.imageAlt[course.slug]}
                    exploreLabel={home.courses.explore}
                    levelsLabel={home.courses.levels}
                    styleIndex={index}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="courses-reveal">
        <section className="courses-experience" aria-labelledby="courses-experience-title">
          <div className="courses-container courses-experience-inner">
            <div className="courses-experience-copy">
              <p className="eyebrow">{copy.experience.eyebrow}</p>
              <h2 id="courses-experience-title">{copy.experience.title}</h2>
              <p className="courses-editorial-lead">{copy.experience.copy}</p>
              <ul className="courses-strength-list">
                {strengths.points.map((item, index) => {
                  const Icon = strengthIcons[index] ?? BookOpen;
                  return (
                    <li key={item.title}>
                      <Icon aria-hidden="true" size={20} />
                      <div><h3>{item.title}</h3><p>{item.copy}</p></div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <figure className="courses-editorial-photo">
              <Image
                src="/images/culture/ghana-digital-learning.webp"
                alt={copy.experience.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 46vw"
              />
            </figure>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="courses-reveal">
        <section className="courses-formats" aria-labelledby="courses-formats-title">
          <div className="courses-container">
            <div className="courses-section-heading">
              <div>
                <p className="eyebrow">{home.formats.eyebrow}</p>
                <h2 id="courses-formats-title">{home.formats.title}</h2>
              </div>
              <p>{home.formats.copy}</p>
            </div>
            <div className="courses-format-list">
              {home.formats.items.map((item, index) => {
                const Icon = formatIcons[index] ?? MonitorPlay;
                return (
                  <article key={item.title}>
                    <span><Icon aria-hidden="true" size={23} /></span>
                    <div><h3>{item.title}</h3><p>{item.copy}</p></div>
                    <span className="courses-format-index">0{index + 1}</span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="courses-reveal">
        <CEFRPathway copy={home.journey} className="courses-levels-section" />
      </ScrollReveal>
      <div className="courses-academics-link">
        <div className="courses-container">
          <p>{copy.academics.copy}</p>
          <a className="text-link" href={`/${locale}/academics/`}>
            {copy.academics.link}<ArrowRight aria-hidden="true" size={16} />
          </a>
        </div>
      </div>

      <ScrollReveal className="courses-reveal">
        <section className="courses-methods" aria-labelledby="courses-methods-title">
          <div className="courses-container courses-methods-inner">
            <div className="courses-methods-copy">
              <p className="eyebrow">{philosophy.eyebrow}</p>
              <h2 id="courses-methods-title">{philosophy.title}</h2>
              <p>{philosophy.copy}</p>
              <p className="courses-methods-note">{philosophy.methodsNote}</p>
              <a className="text-link" href={`/${locale}/academics/`}>
                {copy.methods.link}<ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
            <figure className="courses-methods-photo">
              <Image
                src="/images/languages/collaborative-learning.webp"
                alt={philosophy.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 43vw"
              />
            </figure>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="courses-reveal">
        <section className="courses-goals" aria-labelledby="courses-goals-title">
          <div className="courses-container">
            <div className="courses-section-heading">
              <div>
                <p className="eyebrow">{copy.goals.eyebrow}</p>
                <h2 id="courses-goals-title">{copy.goals.title}</h2>
              </div>
              <p>{copy.goals.copy}</p>
            </div>
            <ul className="courses-goals-list">
              {copy.goals.items.map((item, index) => {
                const Icon = goalIcons[index] ?? Globe2;
                return (
                  <li key={item.title}>
                    <Icon aria-hidden="true" size={22} />
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      <section className="courses-final-cta" aria-labelledby="courses-final-title">
        <div className="courses-container courses-final-inner">
          <div>
            <p className="courses-eyebrow">{copy.finalCta.eyebrow}</p>
            <h2 id="courses-final-title">{copy.finalCta.title}</h2>
            <p>{copy.finalCta.copy}</p>
          </div>
          <div className="courses-final-actions">
            <a className="button button-light" href={publicForms.studentApplication.url} target="_blank" rel="noreferrer">
              {copy.finalCta.apply}<ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a className="courses-final-contact" href={`/${locale}/contact/`}>
              {copy.finalCta.contact}<ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
