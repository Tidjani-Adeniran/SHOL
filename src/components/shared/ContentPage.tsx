import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { courses } from "@/data/courses";
import { siteConfig } from "@/config/site";
import { getMessages, type Locale } from "@/i18n/messages";
import { AboutPage } from "@/components/pages/AboutPage";
import { ContactPage } from "@/components/pages/ContactPage";
import { CoursesPage } from "@/components/pages/CoursesPage";
import { LanguageCoursePage } from "@/components/pages/LanguageCoursePage";
import { TeacherOutsourcingPage } from "@/components/pages/TeacherOutsourcingPage";
import { TeacherTrainingPage } from "@/components/pages/TeacherTrainingPage";
import { StudentLifePage } from "@/components/pages/StudentLifePage";

export function ContentPage({ locale, slug }: { locale: Locale; slug: string[] }) {
  const path = (segment: string) => `/${locale}/${segment}/`;
  const course = slug[0] === "courses" ? courses.find((item) => item.slug === slug[1]) : undefined;
  const key = course ? `courses/${course.slug}` : slug.join("/");
  const messages = getMessages(locale);

  if (key === "about") {
    return <AboutPage locale={locale} messages={messages} />;
  }

  if (key === "courses") {
    return <CoursesPage locale={locale} messages={messages} />;
  }

  if (key === "teacher-training") {
    return <TeacherTrainingPage locale={locale} copy={messages.teacherTraining} />;
  }

  if (key === "teacher-outsourcing") {
    return <TeacherOutsourcingPage locale={locale} copy={messages.teacherOutsourcing} messages={messages} />;
  }

  if (key === "student-life") {
    return <StudentLifePage locale={locale} copy={messages.studentLife} />;
  }

  if (key === "contact") {
    return <ContactPage copy={messages.contactPage} />;
  }

  if (course) {
    return (
      <LanguageCoursePage
        locale={locale}
        course={course}
        copy={messages.courseCatalogue.languages[course.slug]}
        messages={messages}
      />
    );
  }

  const page = messages.contentPages.pages[slug[0] as keyof typeof messages.contentPages.pages];
  if (!page) notFound();

  return (
    <article className="content-page">
      <header className="page-header">
        <p className="eyebrow">Simplice House of Languages</p>
        <h1>{page.title}</h1>
        <p>{page.lede}</p>
      </header>
      <section className="content-grid">
        <div>
          {page.sections.map(({ title, copy }) => (
            <section className="text-section" key={title}>
              <h2>{title}</h2>
              <p>{copy}</p>
            </section>
          ))}
        </div>
        <aside className="info-panel">
          <h2>{messages.contentPages.sidebar.title}</h2>
          <p>{messages.contentPages.sidebar.copy}</p>
          <a className="button button-primary" href={path("admissions")}>
            {messages.contentPages.sidebar.apply}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a className="text-link" href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
            {messages.contentPages.sidebar.whatsapp}
          </a>
        </aside>
      </section>
    </article>
  );
}
