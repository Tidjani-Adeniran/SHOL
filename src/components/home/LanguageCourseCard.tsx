import Image from "next/image";
import { ArrowRight, BookOpen } from "lucide-react";
import type { Course } from "@/data/courses";
import type { Locale } from "@/i18n/messages";

type Props = {
  course: Course;
  locale: Locale;
  name: string;
  description: string;
  imageAlt: string;
  exploreLabel: string;
  levelsLabel: string;
  styleIndex: number;
};

export function LanguageCourseCard({
  course,
  locale,
  name,
  description,
  imageAlt,
  exploreLabel,
  levelsLabel,
  styleIndex,
}: Props) {
  return (
    <a
      className="language-card"
      href={`/${locale}/courses/${course.slug}/`}
      style={{ "--course-accent": course.accent, "--card-index": styleIndex } as React.CSSProperties}
    >
      <div className="language-card-image">
        <Image
          src={course.image}
          alt={imageAlt}
          fill
          sizes="(max-width: 520px) 100vw, (max-width: 820px) 50vw, (max-width: 1050px) 33vw, 25vw"
        />
      </div>
      <div className="language-card-content">
        <h3>{name}</h3>
        <p>{description}</p>
        <span className="language-card-level">
          <BookOpen size={15} aria-hidden="true" />
          {levelsLabel}
        </span>
        <span className="language-card-link">
          {exploreLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
