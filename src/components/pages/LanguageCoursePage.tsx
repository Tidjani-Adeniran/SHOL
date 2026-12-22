import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Ear,
  MessageCircle,
  PenLine,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CEFRPathway } from "@/components/shared/CEFRPathway";
import { publicForms } from "@/config/forms";
import { siteConfig } from "@/config/site";
import { courses, type Course, type CourseSlug } from "@/data/courses";
import type { Locale, Messages } from "@/i18n/messages";

const skillIcons = [MessageCircle, Ear, BookOpen, PenLine] as const;

type LanguageCopy = Messages["courseCatalogue"]["languages"][CourseSlug];

export function LanguageCoursePage({
  locale,
  course,
  copy,
  messages,
}: {
  locale: Locale;
  course: Course;
  copy: LanguageCopy;
  messages: Messages;
}) {
  const common = messages.courseCatalogue.languagePage;
  const courseName = messages.home.courses.names[course.slug];
  const whatsappUrl = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(common.whatsappMessage)}`;
  const relatedCourses = copy.related
    .map((slug) => courses.find((item) => item.slug === slug))
    .filter((item): item is Course => Boolean(item));

  return (
    <article className="language-page">
      <section className="language-hero" aria-labelledby="language-page-title">
        <div className="language-container language-hero-inner">
          <div className="language-hero-copy">
            <p className="language-eyebrow">{common.metaEyebrow}</p>
            <h1 id="language-page-title">{courseName}</h1>
            <span
              className="language-hero-greeting"
              dir={course.rtl ? "rtl" : "ltr"}
              lang={course.rtl ? "ar" : course.slug === "japanese" ? "ja" : undefined}
            >
              {course.greeting}
            </span>
            <p className="language-hero-intro">{copy.intro}</p>
            <div className="language-hero-actions">
              <a className="button button-primary" href={publicForms.studentApplication.url} target="_blank" rel="noreferrer">
                {common.apply}<ArrowUpRight aria-hidden="true" size={17} />
              </a>
              <a className="button button-outline-light" href={`/${locale}/contact/`}>
                {common.enquiry}<ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
          <figure className="language-hero-photo">
            <Image
              src={course.image}
              alt={messages.home.courses.imageAlt[course.slug]}
              fill
              preload
              sizes="(max-width: 900px) 100vw, 49vw"
            />
          </figure>
        </div>
      </section>

      <ScrollReveal className="language-reveal">
        <section className="language-overview" aria-labelledby="language-overview-title">
          <div className="language-container language-overview-grid">
            <div className="language-overview-heading">
              <p className="eyebrow">{courseName}</p>
              <h2 id="language-overview-title">{common.aboutTitle}</h2>
            </div>
            <div className="language-overview-copy">
              <p>{copy.overview}</p>
              <h3>{common.whyTitle}</h3>
              <ul>
                {copy.reasons.map((reason) => <li key={reason}>{reason}</li>)}
              </ul>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="language-reveal">
        <section className="language-audience" aria-labelledby="language-audience-title">
          <div className="language-container language-audience-inner">
            <div>
              <p className="eyebrow">{common.audienceEyebrow}</p>
              <h2 id="language-audience-title">{common.audienceTitle}</h2>
            </div>
            <p>{copy.audience}</p>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="language-reveal">
        <section className="language-skills" aria-labelledby="language-skills-title">
          <div className="language-container">
            <div className="language-section-heading">
              <p className="eyebrow">{common.skillsEyebrow}</p>
              <h2 id="language-skills-title">{common.skillsTitle}</h2>
              <p>{copy.skillsIntro}</p>
            </div>
            <ul className="language-skill-list">
              {copy.skills.map((skill, index) => {
                const Icon = skillIcons[index] ?? BookOpen;
                const label = common.skillLabels[index] ?? "";
                return (
                  <li key={label}>
                    <Icon aria-hidden="true" size={22} />
                    <span>{label}</span>
                    <p>{skill}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="language-reveal">
        <CEFRPathway
          copy={messages.home.journey}
          className="language-levels"
        />
        <div className="language-levels-caption">
          <div className="language-container">
            <h2>{common.levelsTitle}</h2>
            <p>{common.levelsCopy}</p>
            <p>{common.durationNote}</p>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="language-reveal">
        <section className="language-formats" aria-labelledby="language-formats-title">
          <div className="language-container">
            <div className="language-section-heading">
              <p className="eyebrow">{common.formatsEyebrow}</p>
              <h2 id="language-formats-title">{common.formatsTitle}</h2>
              <p>{common.formatsCopy}</p>
            </div>
            <div className="language-format-list">
              {messages.home.formats.items.map((item, index) => (
                <article key={item.title}>
                  <span>0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="language-reveal">
        <section className="language-faq" aria-labelledby="language-faq-title">
          <div className="language-container language-faq-layout">
            <div className="language-section-heading">
              <p className="eyebrow">{common.faqEyebrow}</p>
              <h2 id="language-faq-title">{common.faqTitle}</h2>
            </div>
            <div className="language-faq-list">
              {copy.faqs.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}<span aria-hidden="true" /></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="language-reveal">
        <section className="language-related" aria-labelledby="language-related-title">
          <div className="language-container">
            <div className="language-section-heading">
              <p className="eyebrow">{common.relatedEyebrow}</p>
              <h2 id="language-related-title">{common.relatedTitle}</h2>
              <p>{common.relatedCopy}</p>
            </div>
            <div className="language-related-list">
              {relatedCourses.map((related) => (
                <a href={`/${locale}/courses/${related.slug}/`} key={related.slug}>
                  <span lang={related.slug === "japanese" ? "ja" : related.rtl ? "ar" : undefined} dir={related.rtl ? "rtl" : "ltr"}>
                    {related.greeting}
                  </span>
                  <strong>{messages.home.courses.names[related.slug]}</strong>
                  <ArrowRight aria-hidden="true" size={18} />
                </a>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <section className="language-final-cta" aria-labelledby="language-final-title">
        <div className="language-container language-final-inner">
          <div>
            <p className="language-eyebrow">{common.finalEyebrow}</p>
            <h2 id="language-final-title">{common.finalTitle}</h2>
            <p>{copy.finalCopy}</p>
          </div>
          <div className="language-final-actions">
            <a className="button button-light" href={publicForms.studentApplication.url} target="_blank" rel="noreferrer">
              {common.apply}<ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a className="language-final-contact" href={`/${locale}/contact/`}>{common.enquiry}<ArrowRight aria-hidden="true" size={16} /></a>
            <a className="language-final-contact" href={whatsappUrl} target="_blank" rel="noreferrer">{common.whatsapp}<ArrowUpRight aria-hidden="true" size={16} /></a>
          </div>
        </div>
      </section>
    </article>
  );
}
