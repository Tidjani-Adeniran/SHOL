import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["","about","courses","academics","teacher-training","teacher-outsourcing","admissions","student-life","contact","faq","privacy","terms"];
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of ["en","fr","de"]) {
    for (const page of pages) entries.push({ url: `https://example.invalid/${locale}/${page}`, changeFrequency: "weekly", priority: page === "" ? 1 : 0.7 });
    for (const course of courses) entries.push({ url: `https://example.invalid/${locale}/courses/${course.slug}/`, changeFrequency: "monthly", priority: 0.8 });
  }
  return entries;
}
