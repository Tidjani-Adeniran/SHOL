import { ArrowRight, Languages, MapPin, Monitor, Wifi, Hotel } from "lucide-react";
import { Globe } from "@/components/globe/Globe";
import { courses } from "@/data/courses";
import type { Locale } from "@/i18n/messages";
import { LearningJourney } from "@/components/academics/LearningJourney";

type Messages = { hero:Record<string,string>; nav:Record<string,string>; labels:Record<string,string> };

export function HomePage({ locale, messages }: { locale: Locale; messages: Messages }) {
  const p = (path: string) => `/${locale}/${path}`;
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Simplice House of Languages · Kasoa</p>
          <h1>{messages.hero.headline}</h1>
          <p className="hero-lead">{messages.hero.copy}</p>
          <div className="button-row">
            <a className="button button-primary" href={p("courses/")}>{messages.hero.explore}<ArrowRight size={18}/></a>
            <a className="button button-secondary" href={p("admissions/")}>{messages.hero.apply}</a>
          </div>
        </div>
        <Globe/>
      </section>

      <section className="highlights" aria-label="SHOL highlights">
        {[["8","Languages"],["6","CEFR levels"],["3","Learning formats"],["2 months","Per scheduled level"]].map(([value,label]) =>
          <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </section>

      <section className="section courses-section">
        <div className="section-heading"><div><p className="eyebrow">Choose your language</p><h2>Eight ways to connect</h2></div><a className="text-link" href={p("courses/")}>View all courses <ArrowRight size={16}/></a></div>
        <div className="course-grid">
          {courses.map((course) => <a className="course-card" key={course.slug} href={p(`courses/${course.slug}/`)}>
            <div className="course-card-top" style={{ "--course-accent": course.accent } as React.CSSProperties}><Languages/><strong dir={course.rtl?"rtl":"ltr"}>{course.greeting}</strong></div>
            <div className="course-card-body"><h3>{course.name}</h3><p>Build practical confidence through structured, guided language learning.</p><span>Explore course <ArrowRight size={15}/></span></div>
          </a>)}
        </div>
      </section>

      <section className="section why-section">
        <div className="why-copy"><p className="eyebrow">Why SHOL</p><h2>Learning designed around real life</h2><p>Study with experienced teachers through flexible in-person, online and hybrid formats.</p></div>
        <div className="feature-list">
          {[
            [Languages,"CEFR-aligned levels","Structured A1–C2 learning journey"],
            [MapPin,"Kasoa location","Learn at Behind Pink FM"],
            [Monitor,"Flexible formats","In-person, online or hybrid"],
            [Wifi,"Campus facilities","Free Wi-Fi and air-conditioned classrooms"],
            [Hotel,"Accommodation","Hostel availability for enquiries"],
          ].map(([Icon,title,copy]) => { const IconComponent = Icon as typeof Languages; return <div className="feature" key={title as string}><IconComponent/><div><h3>{title as string}</h3><p>{copy as string}</p></div></div>; })}
        </div>
      </section>

      <LearningJourney locale={locale}/>

      <section className="section services-section">
        <div><p className="eyebrow">Professional services</p><h2>Grow as an educator or strengthen your school</h2></div>
        <div className="service-grid">
          <article><span>01</span><h3>Teacher Training</h3><p>Professional development in CLIL/MCA/Pimsleur methodologies.</p><a href={p("teacher-training/")}>Register interest <ArrowRight size={16}/></a></article>
          <article><span>02</span><h3>Teacher Outsourcing</h3><p>Request language teaching support for your school or institution.</p><a href={p("teacher-outsourcing/")}>Request a teacher <ArrowRight size={16}/></a></article>
        </div>
      </section>

      <section className="final-cta">
        <p className="eyebrow">Start your next chapter</p><h2>Your next conversation could change your future.</h2>
        <div className="button-row"><a className="button button-primary" href={p("admissions/")}>Apply Now</a><a className="button button-light" href={p("contact/")}>Talk to an adviser</a></div>
      </section>
    </>
  );
}
