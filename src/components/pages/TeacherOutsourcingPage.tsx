import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Languages,
  MessagesSquare,
  School,
  Search,
  UsersRound,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { publicForms } from "@/config/forms";
import { courses } from "@/data/courses";
import type { Locale, Messages } from "@/i18n/messages";

type Copy = Messages["teacherOutsourcing"];

const institutionIcons = [School, GraduationCap, Building2, Languages, UsersRound] as const;
const benefitIcons = [ClipboardCheck, MessagesSquare, CheckCircle2] as const;
const processIcons = [ClipboardCheck, MessagesSquare, Search, ArrowRight] as const;

export function TeacherOutsourcingPage({
  locale,
  copy,
  messages,
}: {
  locale: Locale;
  copy: Copy;
  messages: Messages;
}) {
  return (
    <article className="teacher-outsourcing-page">
      <section className="outsourcing-hero" aria-labelledby="outsourcing-title">
        <div className="outsourcing-hero-inner">
          <div className="outsourcing-hero-copy">
            <p className="outsourcing-eyebrow">{copy.heroEyebrow}</p>
            <h1 id="outsourcing-title">{copy.title}</h1>
            <p className="outsourcing-hero-lead">{copy.heroCopy}</p>
            <div className="outsourcing-hero-actions">
              <a
                className="button button-primary"
                href={publicForms.generalEnquiry.url}
                target="_blank"
                rel="noreferrer"
              >
                {copy.requestTeacher}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="button button-on-dark" href={`/${locale}/contact/`}>
                {copy.contactLink}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="outsourcing-hero-note">{copy.heroNote}</p>
          </div>
          <figure className="outsourcing-hero-image">
            <Image
              src="/images/services/professional-communication.webp"
              alt={copy.heroImageAlt}
              fill
              preload
              sizes="(max-width: 900px) 100vw, 48vw"
            />
          </figure>
        </div>
      </section>

      <ScrollReveal className="outsourcing-reveal">
        <section className="outsourcing-languages" aria-labelledby="outsourcing-languages-title">
          <div className="outsourcing-container">
            <div className="outsourcing-section-heading">
              <div>
                <p className="eyebrow">{copy.languages.eyebrow}</p>
                <h2 id="outsourcing-languages-title">{copy.languages.title}</h2>
              </div>
              <p>{copy.languages.copy}</p>
            </div>
            <ul className="outsourcing-language-list" aria-label={copy.languages.listLabel}>
              {courses.map((course, index) => (
                <li key={course.slug}>
                  <span className="outsourcing-language-index">0{index + 1}</span>
                  <span>{messages.home.courses.names[course.slug]}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="outsourcing-reveal">
        <section className="outsourcing-institutions" aria-labelledby="outsourcing-institutions-title">
          <div className="outsourcing-container outsourcing-institutions-grid">
            <div className="outsourcing-institutions-copy">
              <p className="eyebrow">{copy.institutions.eyebrow}</p>
              <h2 id="outsourcing-institutions-title">{copy.institutions.title}</h2>
              <p className="outsourcing-body-copy">{copy.institutions.copy}</p>
              <ul className="outsourcing-institution-list" aria-label={copy.institutions.listLabel}>
                {copy.institutions.items.map((item, index) => {
                  const Icon = institutionIcons[index] ?? School;
                  return (
                    <li key={item.title}>
                      <Icon size={20} aria-hidden="true" />
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.copy}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <figure className="outsourcing-context-image">
              <Image
                src="/images/languages/collaborative-learning.webp"
                alt={copy.contextImageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </figure>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="outsourcing-reveal">
        <section className="outsourcing-benefits" aria-labelledby="outsourcing-benefits-title">
          <div className="outsourcing-container">
            <div className="outsourcing-section-heading">
              <div>
                <p className="eyebrow">{copy.benefits.eyebrow}</p>
                <h2 id="outsourcing-benefits-title">{copy.benefits.title}</h2>
              </div>
              <p>{copy.benefits.copy}</p>
            </div>
            <ul className="outsourcing-benefit-list">
              {copy.benefits.items.map((item, index) => {
                const Icon = benefitIcons[index] ?? CheckCircle2;
                return (
                  <li key={item.title}>
                    <Icon size={22} aria-hidden="true" />
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="outsourcing-reveal">
        <section className="outsourcing-process" aria-labelledby="outsourcing-process-title">
          <div className="outsourcing-container">
            <div className="outsourcing-process-heading">
              <p className="outsourcing-eyebrow">{copy.process.eyebrow}</p>
              <h2 id="outsourcing-process-title">{copy.process.title}</h2>
              <p>{copy.process.copy}</p>
            </div>
            <ol className="outsourcing-process-list">
              {copy.process.steps.map((step, index) => {
                const Icon = processIcons[index] ?? CheckCircle2;
                return (
                  <li key={step.title}>
                    <span className="outsourcing-step-number">0{index + 1}</span>
                    <Icon size={23} aria-hidden="true" />
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </li>
                );
              })}
            </ol>
            <p className="outsourcing-process-note">{copy.process.note}</p>
          </div>
        </section>
      </ScrollReveal>

      <section className="outsourcing-final-cta" aria-labelledby="outsourcing-final-title">
        <div className="outsourcing-container outsourcing-final-inner">
          <div>
            <p className="eyebrow">{copy.finalCta.eyebrow}</p>
            <h2 id="outsourcing-final-title">{copy.finalCta.title}</h2>
            <p>{copy.finalCta.copy}</p>
          </div>
          <a
            className="button button-primary"
            href={publicForms.generalEnquiry.url}
            target="_blank"
            rel="noreferrer"
          >
            {copy.finalCta.button}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>
    </article>
  );
}
