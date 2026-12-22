import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  BookOpen,
  ExternalLink,
  GraduationCap,
  MapPin,
  MessageCircle,
  MonitorPlay,
  Phone,
  School,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { siteConfig } from "@/config/site";
import { publicForms } from "@/config/forms";
import type { Messages } from "@/i18n/messages";

type Copy = Messages["contactPage"];

const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.2224063895924!2d-0.41971082496770806!3d5.533993694446162!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdfbbfd4e082323%3A0x81408c1e35fb0b37!2sSimplice%20House%20Of%20Languages!5e0!3m2!1sen!2sgh!4v1797887224864!5m2!1sen!2sgh";
const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=5.533993694446162%2C-0.41971082496770806";

const helpIcons = [BookOpen, GraduationCap, School, MonitorPlay, BedDouble] as const;

export function ContactPage({ copy }: { copy: Copy }) {
  const whatsappUrl = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(copy.whatsappMessage)}`;

  return (
    <article className="contact-page">
      <section className="contact-hero" aria-labelledby="contact-page-title">
        <div className="contact-container contact-hero-inner">
          <div className="contact-hero-copy">
            <p className="contact-eyebrow">{copy.hero.eyebrow}</p>
            <h1 id="contact-page-title">{copy.hero.title}</h1>
            <p className="contact-hero-lead">{copy.hero.copy}</p>
            <div className="contact-hero-actions">
              <a className="button button-primary" href="#contact-general-enquiry">
                {copy.hero.enquiry}
                <ArrowDown aria-hidden="true" size={17} />
              </a>
              <a className="button button-light" href={publicForms.studentApplication.url} target="_blank" rel="noreferrer">
                {copy.hero.apply}
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
              <a className="contact-whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" size={18} />
                {copy.hero.whatsapp}
              </a>
            </div>
          </div>
          <div className="contact-hero-aside" aria-hidden="true">
            <span className="contact-hero-mark">SHOL</span>
            <span className="contact-hero-aside-rule" />
            <span className="contact-hero-aside-label">{copy.hero.aside}</span>
          </div>
        </div>
      </section>

      <ScrollReveal className="contact-reveal">
        <section className="contact-location" aria-labelledby="contact-location-title">
          <div className="contact-container contact-location-grid">
            <div className="contact-location-copy">
              <p className="eyebrow">{copy.location.eyebrow}</p>
              <h2 id="contact-location-title">{copy.location.title}</h2>
              <p className="contact-location-intro">{copy.location.copy}</p>
              <div className="contact-detail-list">
                <div className="contact-detail">
                  <span className="contact-detail-icon"><MapPin aria-hidden="true" size={20} /></span>
                  <div>
                    <h3>{copy.location.addressLabel}</h3>
                    <address>{siteConfig.address}.</address>
                  </div>
                </div>
                <div className="contact-detail">
                  <span className="contact-detail-icon"><Phone aria-hidden="true" size={20} /></span>
                  <div>
                    <h3>{copy.location.phoneLabel}</h3>
                    <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
                  </div>
                </div>
                <div className="contact-detail">
                  <span className="contact-detail-icon"><MessageCircle aria-hidden="true" size={20} /></span>
                  <div>
                    <h3>{copy.location.whatsappLabel}</h3>
                    <a href={whatsappUrl} target="_blank" rel="noreferrer">{siteConfig.whatsapp}</a>
                  </div>
                </div>
              </div>
              <a className="button button-primary contact-directions" href={directionsUrl} target="_blank" rel="noreferrer">
                {copy.location.directions}
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
            <div className="contact-map-frame">
              <iframe
                src={mapEmbedUrl}
                title={copy.location.mapTitle}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="contact-reveal">
        <section className="contact-help" aria-labelledby="contact-help-title">
          <div className="contact-container">
            <div className="contact-section-heading">
              <div>
                <p className="eyebrow">{copy.help.eyebrow}</p>
                <h2 id="contact-help-title">{copy.help.title}</h2>
              </div>
              <p>{copy.help.copy}</p>
            </div>
            <div className="contact-help-list">
              {copy.help.categories.map((category, index) => {
                const Icon = helpIcons[index];
                return (
                  <article className="contact-help-item" key={category.title}>
                    <Icon aria-hidden="true" size={23} strokeWidth={1.8} />
                    <div>
                      <h3>{category.title}</h3>
                      <p>{category.copy}</p>
                      <a href="#contact-general-enquiry">
                        {category.action}
                        <ArrowRight aria-hidden="true" size={16} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="contact-reveal">
        <section className="contact-forms" aria-labelledby="contact-forms-title">
          <div className="contact-container">
            <div className="contact-section-heading contact-forms-heading">
              <div>
                <p className="eyebrow">{copy.forms.eyebrow}</p>
                <h2 id="contact-forms-title">{copy.forms.title}</h2>
              </div>
              <p>{copy.forms.copy}</p>
            </div>
            <div className="contact-form-grid">
              <article className="contact-form-card contact-form-application" id="contact-application-form">
                <span className="contact-form-icon"><GraduationCap aria-hidden="true" size={23} /></span>
                <p className="contact-form-kicker">{copy.forms.application.kicker}</p>
                <h3>{copy.forms.application.title}</h3>
                <p className="contact-form-copy">{copy.forms.application.copy}</p>
                <a className="button button-primary" href={publicForms.studentApplication.url} target="_blank" rel="noreferrer">
                  {copy.forms.application.action}
                  <ExternalLink aria-hidden="true" size={16} />
                </a>
                <details className="contact-form-embed">
                  <summary>{copy.forms.application.embedLabel}</summary>
                  <iframe
                    src={publicForms.studentApplication.embedUrl}
                    title={copy.forms.application.frameTitle}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </details>
              </article>
              <article className="contact-form-card contact-form-enquiry" id="contact-general-enquiry">
                <span className="contact-form-icon"><MessageCircle aria-hidden="true" size={22} /></span>
                <p className="contact-form-kicker">{copy.forms.enquiry.kicker}</p>
                <h3>{copy.forms.enquiry.title}</h3>
                <p className="contact-form-copy">{copy.forms.enquiry.copy}</p>
                <a className="button button-primary" href={publicForms.generalEnquiry.url} target="_blank" rel="noreferrer">
                  {copy.forms.enquiry.action}
                  <ExternalLink aria-hidden="true" size={16} />
                </a>
                <details className="contact-form-embed">
                  <summary>{copy.forms.enquiry.embedLabel}</summary>
                  <iframe
                    src={publicForms.generalEnquiry.embedUrl}
                    title={copy.forms.enquiry.frameTitle}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </details>
              </article>
            </div>
            <p className="contact-forms-note">{copy.forms.note}</p>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="contact-reveal">
        <section className="contact-faq" aria-labelledby="contact-faq-title">
          <div className="contact-container contact-faq-layout">
            <div className="contact-faq-heading">
              <p className="eyebrow">{copy.faq.eyebrow}</p>
              <h2 id="contact-faq-title">{copy.faq.title}</h2>
              <p>{copy.faq.copy}</p>
            </div>
            <div className="contact-faq-list">
              {copy.faq.items.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}<span aria-hidden="true" /></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <section className="contact-final-cta" aria-labelledby="contact-final-title">
        <div className="contact-container contact-final-inner">
          <div>
            <p className="contact-eyebrow">{copy.finalCta.eyebrow}</p>
            <h2 id="contact-final-title">{copy.finalCta.title}</h2>
            <p>{copy.finalCta.copy}</p>
          </div>
          <div className="contact-final-actions">
            <a className="button button-light" href="#contact-general-enquiry">{copy.finalCta.enquiry}<ArrowDown aria-hidden="true" size={16} /></a>
            <a className="contact-final-phone" href={siteConfig.phoneHref}><Phone aria-hidden="true" size={17} />{siteConfig.phone}</a>
          </div>
        </div>
      </section>
    </article>
  );
}
