import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { courses } from "@/data/courses";
import { getMessages, type Locale } from "@/i18n/messages";
import { ContentPage } from "@/components/shared/ContentPage";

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
  const title = slug.join(" ");
  return { title: `${title.replace(/\b\w/g, (c) => c.toUpperCase())} — SHOL`, description: getMessages(locale as Locale).hero.copy };
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string[] }> }) {
  const { locale, slug } = await params;
  if (!["en","fr","de"].includes(locale)) notFound();
  const validPage = pages.includes(slug[0]) || (slug[0] === "courses" && courses.some((c) => c.slug === slug[1]));
  if (!validPage) notFound();
  return <ContentPage locale={locale as Locale} slug={slug} />;
}
