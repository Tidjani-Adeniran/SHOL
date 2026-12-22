import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.publicOrigin) return [];

  const pages = ["","about","courses","academics","teacher-training","teacher-outsourcing","admissions","student-life","contact","faq","privacy","terms"];
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of ["en","fr","de"]) {
    for (const page of pages) {
      const path = page ? `${locale}/${page}/` : `${locale}/`;
      entries.push({ url: new URL(path, `${siteConfig.publicOrigin}/`).toString(), changeFrequency: "weekly", priority: page === "" ? 1 : 0.7 });
    }
    for (const course of courses) {
      const path = `${locale}/courses/${course.slug}/`;
      entries.push({ url: new URL(path, `${siteConfig.publicOrigin}/`).toString(), changeFrequency: "monthly", priority: 0.8 });
    }
  }
  return entries;
}
