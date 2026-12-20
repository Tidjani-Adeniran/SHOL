"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { courses } from "@/data/courses";
import { localeNames, type Locale } from "@/i18n/messages";

type Messages = { nav: Record<string,string>; labels: Record<string,string> };

export function Navbar({ locale, messages }: { locale: Locale; messages: Messages }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const outside = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpenMenu(null); setMobileOpen(false); }
    };
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("mousedown", outside); document.removeEventListener("keydown", escape); };
  }, []);

  const localized = (path: string) => `/${locale}/${path}`.replace("//","/");
  const languageHref = (next: Locale) => typeof window === "undefined" ? `/${next}/` : `/${next}${window.location.pathname.replace(/^\/(en|fr|de)/,"")}`;

  return (
    <header className="site-header" ref={navRef}>
      <div className="nav-shell">
        <a className="brand" href={localized("")} aria-label="SHOL home">
          <Image src="/images/branding/SHOL-Logo.png" alt="Simplice House of Languages" width={340} height={118} priority />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href={localized("")}>{messages.nav.home}</a>
          <a href={localized("about/")}>{messages.nav.about}</a>
          <div className="nav-dropdown">
            <button type="button" aria-expanded={openMenu==="courses"} onClick={() => setOpenMenu(openMenu==="courses"?null:"courses")}>{messages.nav.courses}<ChevronDown size={15}/></button>
            {openMenu==="courses" && <div className="dropdown-panel">
              {courses.map((course) => <a key={course.slug} href={localized(`courses/${course.slug}/`)}><strong>{course.name}</strong><span>{course.greeting}</span></a>)}
              <a className="dropdown-all" href={localized("courses/")}>{messages.nav.courses}</a>
            </div>}
          </div>
          <div className="nav-dropdown">
            <button type="button" aria-expanded={openMenu==="services"} onClick={() => setOpenMenu(openMenu==="services"?null:"services")}>{messages.nav.services}<ChevronDown size={15}/></button>
            {openMenu==="services" && <div className="dropdown-panel dropdown-compact">
              <a href={localized("teacher-training/")}>{messages.nav.training}</a>
              <a href={localized("teacher-outsourcing/")}>{messages.nav.outsourcing}</a>
            </div>}
          </div>
          <a href={localized("student-life/")}>{messages.nav.studentLife}</a>
          <a href={localized("contact/")}>{messages.nav.contact}</a>
        </nav>
        <div className="nav-actions">
          <div className="language-switcher" aria-label={messages.labels.language}>
            {(["en","fr","de"] as Locale[]).map((next) => <a key={next} className={next===locale?"active":""} href={languageHref(next)}>{localeNames[next].slice(0,2)}</a>)}
          </div>
          <a className="nav-apply" href={localized("admissions/")}>{messages.nav.apply}</a>
          <button className="mobile-toggle" type="button" aria-label={mobileOpen?messages.labels.close:messages.labels.menu} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen?<X/>:<Menu/>}
          </button>
        </div>
      </div>
      {mobileOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
        <a href={localized("")}>{messages.nav.home}</a><a href={localized("about/")}>{messages.nav.about}</a><a href={localized("courses/")}>{messages.nav.courses}</a>
        <a href={localized("academics/")}>Academics</a><a href={localized("teacher-training/")}>{messages.nav.training}</a><a href={localized("student-life/")}>{messages.nav.studentLife}</a><a href={localized("contact/")}>{messages.nav.contact}</a>
      </nav>}
    </header>
  );
}
