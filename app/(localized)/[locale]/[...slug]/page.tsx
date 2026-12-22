import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { courses } from "@/data/courses";
import { getMessages, type Locale } from "@/i18n/messages";
import { ContentPage } from "@/components/shared/ContentPage";
import { getLocalizedAlternates } from "@/config/seo";

const pages = ["about","courses","academics","teacher-training","teacher-outsourcing","admissions","student-life","contact","faq","privacy","terms"];

export function generateStaticParams() {
  const params: Array<{ locale: string; slug: string[] }> = [];
  for (const locale of ["en","fr","de"]) {
    for (const page of pages) params.push({ locale, slug: [page] });
    for (const course of courses) params.push({ locale, slug: ["courses", course.slug] });
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string[] }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!["en","fr","de"].includes(locale)) return {};
  const messages = getMessages(locale as Locale);
  const alternates = getLocalizedAlternates(locale as Locale, slug);
  const withAlternates = (metadata: Metadata): Metadata => ({
    ...metadata,
    ...(alternates ? { alternates } : {}),
  });

  if (slug.length === 1 && slug[0] === "courses") {
    return withAlternates({
      title: messages.courseCatalogue.landing.metaTitle,
      description: messages.courseCatalogue.landing.metaDescription,
    });
  }
  if (slug.length === 2 && slug[0] === "courses") {
    const course = courses.find((item) => item.slug === slug[1]);
    if (course) {
      const copy = messages.courseCatalogue.languages[course.slug];
      return withAlternates({ title: copy.metaTitle, description: copy.metaDescription });
    }
  }
  if (slug.length === 1 && slug[0] === "about") {
    return withAlternates({
      title: messages.aboutPage.metaTitle,
      description: messages.aboutPage.metaDescription,
    });
  }
  if (slug.length === 1 && slug[0] === "teacher-training") {
    return withAlternates({
      title: messages.teacherTraining.metaTitle,
      description: messages.teacherTraining.metaDescription,
    });
  }
  if (slug.length === 1 && slug[0] === "teacher-outsourcing") {
    return withAlternates({
      title: messages.teacherOutsourcing.metaTitle,
      description: messages.teacherOutsourcing.metaDescription,
    });
  }
  if (slug.length === 1 && slug[0] === "student-life") {
    return withAlternates({
      title: messages.studentLife.metaTitle,
      description: messages.studentLife.metaDescription,
    });
  }
  if (slug.length === 1 && slug[0] === "contact") {
    return withAlternates({
      title: messages.contactPage.metaTitle,
      description: messages.contactPage.metaDescription,
    });
  }
  if (slug.length === 1) {
    const page = messages.contentPages.pages[slug[0] as keyof typeof messages.contentPages.pages];
    if (page) return withAlternates({ title: page.metaTitle, description: page.metaDescription });
  }
  return withAlternates({ title: `SHOL — ${messages.hero.headline}`, description: messages.hero.copy });
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string[] }> }) {
  const { locale, slug } = await params;
  if (!["en","fr","de"].includes(locale)) notFound();
  const validPage = pages.includes(slug[0]) || (slug[0] === "courses" && courses.some((c) => c.slug === slug[1]));
  if (!validPage) notFound();
  return <ContentPage locale={locale as Locale} slug={slug} />;
}
