import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Eye,
  GraduationCap,
  Lightbulb,
  MessagesSquare,
  RefreshCw,
  School,
  Search,
  Target,
  UsersRound,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { siteConfig } from "@/config/site";
import { teacherTrainingForm } from "@/config/teacherTraining";
import type { Locale, Messages } from "@/i18n/messages";

type Copy = Messages["teacherTraining"];

const stageIcons = [Search, Eye, BookOpen, ClipboardCheck, RefreshCw] as const;
const competencyIcons = [Target, BookOpen, MessagesSquare, UsersRound, CheckCircle2, Lightbulb] as const;
const participantIcons = [GraduationCap, School, BookOpen, Building2] as const;

export function TeacherTrainingPage({ locale, copy }: { locale: Locale; copy: Copy }) {
  const form = teacherTrainingForm;

  return (
    <article className="teacher-training-page">
      <section className="training-hero" aria-labelledby="training-title">
        <div className="training-hero-inner">
          <div className="training-hero-copy">
            <p className="training-eyebrow">{copy.heroEyebrow}</p>
            <h1 id="training-title">{copy.title}</h1>
            <p className="training-hero-lead">{copy.heroCopy}</p>
            <div className="button-row">
              <a className="button button-primary" href="#teacher-training-enquiry">
                {copy.heroPrimary}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="button button-on-dark" href={`/${locale}/admissions/`}>
                {copy.heroSecondary}
              </a>
            </div>
            <p className="training-hero-note">{copy.heroNote}</p>
          </div>
          <figure className="training-hero-image">
            <Image
              src="/images/services/professional-communication.webp"
              alt={copy.heroImageAlt}
              fill
              preload
              sizes="(max-width: 820px) 100vw, 48vw"
            />
          </figure>
        </div>
      </section>

      <ScrollReveal className="training-reveal">
        <section className="training-intro training-container" aria-labelledby="training-intro-title">
          <div>
            <p className="eyebrow">{copy.introEyebrow}</p>
            <h2 id="training-intro-title">{copy.introTitle}</h2>
          </div>
          <div className="training-intro-copy">
            <p>{copy.introCopy}</p>
            <p className="training-editorial-note">
              <span aria-hidden="true">“</span>
              {copy.introNote}
            </p>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="training-reveal">
        <section className="training-methods" aria-labelledby="training-methods-title">
          <div className="training-container training-methods-layout">
            <div className="training-methods-intro">
              <p className="eyebrow">{copy.methodologies.eyebrow}</p>
              <h2 id="training-methods-title">{copy.methodologies.title}</h2>
              <p>{copy.methodologies.intro}</p>
              <span className="training-status training-status-listed">
                <CheckCircle2 size={16} aria-hidden="true" />
                {copy.methodologies.listedLabel}
              </span>
              <p className="training-approval-note">{copy.methodologies.listedNote}</p>
            </div>
            <div className="training-method-list">
              {copy.methodologies.listed.map((method, index) => (
                <article className="training-method" key={method.name}>
                  <span className="training-method-index">0{index + 1}</span>
                  <div>
                    <h3>{method.name}</h3>
                    <p>{method.copy}</p>
                  </div>
                </article>
              ))}
              <article className="training-method training-method-proposed">
                <span className="training-method-index">04</span>
                <div>
                  <span className="training-status training-status-proposed">{copy.methodologies.proposedLabel}</span>
                  <h3>{copy.methodologies.proposed.name}</h3>
                  <p>{copy.methodologies.proposed.copy}</p>
                </div>
              </article>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="training-reveal">
        <section className="training-competencies training-container" aria-labelledby="training-competencies-title">
          <div className="training-section-heading">
            <div>
              <p className="eyebrow">{copy.competencies.eyebrow}</p>
              <h2 id="training-competencies-title">{copy.competencies.title}</h2>
            </div>
            <p className="training-approval-note">{copy.competencies.note}</p>
          </div>
          <ul className="training-competency-list">
            {copy.competencies.items.map((item, index) => {
              const Icon = competencyIcons[index] ?? CheckCircle2;
              return (
                <li key={item.title}>
                  <Icon size={22} aria-hidden="true" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal className="training-reveal">
        <section className="training-audience training-container" aria-labelledby="training-audience-title">
          <div className="training-audience-heading">
            <p className="eyebrow">{copy.audience.eyebrow}</p>
            <h2 id="training-audience-title">{copy.audience.title}</h2>
            <p>{copy.audience.copy}</p>
          </div>
          <ul className="training-audience-list">
            {copy.audience.items.map((item, index) => {
              const Icon = participantIcons[index] ?? UsersRound;
              return (
                <li key={item.title}>
                  <Icon size={25} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </li>
              );
            })}
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal className="training-reveal">
        <section className="training-approach" aria-labelledby="training-approach-title">
          <div className="training-container">
            <div className="training-approach-heading">
              <p className="training-eyebrow">{copy.approach.eyebrow}</p>
              <h2 id="training-approach-title">{copy.approach.title}</h2>
              <p>{copy.approach.copy}</p>
              <span className="training-approach-note">{copy.approach.note}</span>
            </div>
            <ol className="training-stages">
              {copy.approach.stages.map((stage, index) => {
                const Icon = stageIcons[index] ?? CheckCircle2;
                return (
                  <li key={stage.title}>
                    <span className="training-stage-number">0{index + 1}</span>
                    <Icon size={23} aria-hidden="true" />
                    <h3>{stage.title}</h3>
                    <p>{stage.copy}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="training-reveal">
        <section className="training-institutions training-container" aria-labelledby="training-institutions-title">
          <figure className="training-institutions-image">
            <Image
              src="/images/languages/team-learning-table.webp"
              alt={copy.institutions.imageAlt}
              width={1200}
              height={800}
              sizes="(max-width: 820px) 100vw, 48vw"
            />
          </figure>
          <div className="training-institutions-copy">
            <p className="eyebrow">{copy.institutions.eyebrow}</p>
            <h2 id="training-institutions-title">{copy.institutions.title}</h2>
            <p>{copy.institutions.copy}</p>
            <ul>
              {copy.institutions.points.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <p className="training-approval-note">{copy.institutions.note}</p>
            <a className="text-link" href={`/${locale}/teacher-outsourcing/`}>
              {copy.institutions.outsourcingLink}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="training-reveal">
        <section className="training-faq training-container" aria-labelledby="training-faq-title">
          <div className="training-faq-heading">
            <p className="eyebrow">{copy.faq.eyebrow}</p>
            <h2 id="training-faq-title">{copy.faq.title}</h2>
            <p>{copy.faq.copy}</p>
          </div>
          <div className="training-faq-list">
            {copy.faq.items.map((item) => (
              <details key={item.question}>
                <summary>
                  <span>{item.question}</span>
                  <ChevronDown size={19} aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="training-reveal">
        <section className="training-enquiry" id="teacher-training-enquiry" aria-labelledby="training-enquiry-title">
          <div className="training-container training-enquiry-layout">
            <div className="training-enquiry-intro">
              <p className="eyebrow">{copy.enquiry.eyebrow}</p>
              <h2 id="training-enquiry-title">{copy.enquiry.title}</h2>
              <p>{copy.enquiry.copy}</p>
            </div>
            {form ? (
              <div className="training-form-frame">
                <div className="training-form-heading">
                  <h3>{copy.enquiry.formHeading}</h3>
                  <a href={form.responderUrl} target="_blank" rel="noreferrer">
                    {copy.enquiry.openForm}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
                <iframe
                  src={form.embedUrl}
                  title={copy.enquiry.formTitle}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            ) : (
              <div className="training-form-pending" role="status">
                <div className="training-form-pending-icon">
                  <MessagesSquare size={25} aria-hidden="true" />
                </div>
                <h3>{copy.enquiry.pendingTitle}</h3>
                <p>{copy.enquiry.pendingCopy}</p>
                <p className="training-approval-note">{copy.enquiry.approvalNote}</p>
                <a className="button button-primary" href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
                  {copy.enquiry.contactLink}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </section>
      </ScrollReveal>

      <section className="training-final-cta" aria-labelledby="training-final-title">
        <div className="training-container training-final-inner">
          <div>
            <p className="eyebrow">{copy.finalCta.eyebrow}</p>
            <h2 id="training-final-title">{copy.finalCta.title}</h2>
            <p>{copy.finalCta.copy}</p>
          </div>
          <div className="button-row">
            <a className="button button-primary" href={`/${locale}/admissions/`}>
              {copy.finalCta.admissions}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="button button-secondary" href={`/${locale}/contact/`}>
              {copy.finalCta.contact}
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
