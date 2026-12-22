"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { courses } from "@/data/courses";
import { localeNames, type Locale, type Messages as DictionaryMessages } from "@/i18n/messages";

export function Navbar({ locale, messages }: { locale: Locale; messages: DictionaryMessages }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [lockedMenu, setLockedMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const outside = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
        setLockedMenu(null);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setLockedMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("mousedown", outside); document.removeEventListener("keydown", escape); };
  }, []);

  const localized = (path: string) => `/${locale}/${path}`.replace("//","/");
  const currentPath = pathname.replace(/^\/(en|fr|de)(?=\/|$)/, "").replace(/\/+$/, "") || "/";
  const languageHref = (next: Locale) => currentPath === "/" ? `/${next}/` : `/${next}${currentPath}/`;
  const normalizePath = (path: string) => `/${path}`.replace(/\/+/g, "/").replace(/\/+$/, "") || "/";
  const isActive = (path: string) => currentPath === normalizePath(path);
  const isInSection = (path: string) => {
    const sectionPath = normalizePath(path);
    return currentPath === sectionPath || currentPath.startsWith(`${sectionPath}/`);
  };
  const coursesActive = isInSection("courses");
  const servicesActive = isInSection("teacher-training") || isInSection("teacher-outsourcing");
  const toggleMenu = (menu: string) => {
    const shouldClose = openMenu === menu && lockedMenu === menu;
    setOpenMenu(shouldClose ? null : menu);
    setLockedMenu(shouldClose ? null : menu);
  };

  return (
    <header className="site-header" ref={navRef}>
      <div className="nav-shell">
        <a className="brand" href={localized("")} aria-label={`${messages.nav.home} — SHOL`} aria-current={isActive("/") ? "page" : undefined}>
          <Image src="/images/branding/SHOL-Logo.png" alt="Simplice House of Languages" width={340} height={118} />
        </a>
        <nav className="desktop-nav" aria-label={messages.labels.mainNavigation}>
          <a href={localized("")} aria-current={isActive("/") ? "page" : undefined}>{messages.nav.home}</a>
          <a href={localized("about/")} aria-current={isActive("about") ? "page" : undefined}>{messages.nav.about}</a>
          <div
            className="nav-dropdown"
            data-open={openMenu === "courses"}
            onMouseEnter={() => {
              setOpenMenu("courses");
              setLockedMenu(null);
            }}
            onMouseLeave={(event) => {
              if (!event.currentTarget.contains(document.activeElement)) {
                setOpenMenu(null);
                setLockedMenu(null);
              }
            }}
            onFocusCapture={() => setOpenMenu("courses")}
            onBlurCapture={(event) => {
              const nextTarget = event.relatedTarget;
              if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                setOpenMenu(null);
                setLockedMenu(null);
              }
            }}
          >
            <button type="button" aria-expanded={openMenu==="courses"} data-active={coursesActive ? "true" : undefined} aria-controls="desktop-courses-menu" onClick={() => toggleMenu("courses")}>{messages.nav.courses}<ChevronDown size={15} aria-hidden="true"/></button>
            <div className="dropdown-panel" id="desktop-courses-menu">
              {courses.map((course) => <a key={course.slug} href={localized(`courses/${course.slug}/`)} aria-current={isActive(`courses/${course.slug}/`) ? "page" : undefined}><strong>{messages.home.courses.names[course.slug]}</strong><span lang={course.slug === "japanese" ? "ja" : course.rtl ? "ar" : undefined} dir={course.rtl ? "rtl" : "ltr"}>{course.greeting}</span></a>)}
              <a className="dropdown-all" href={localized("courses/")} aria-current={isActive("courses/") ? "page" : undefined}>{messages.nav.allCourses}</a>
            </div>
          </div>
          <div
            className="nav-dropdown"
            data-open={openMenu === "services"}
            onMouseEnter={() => {
              setOpenMenu("services");
              setLockedMenu(null);
            }}
            onMouseLeave={(event) => {
              if (!event.currentTarget.contains(document.activeElement)) {
                setOpenMenu(null);
                setLockedMenu(null);
              }
            }}
            onFocusCapture={() => setOpenMenu("services")}
            onBlurCapture={(event) => {
              const nextTarget = event.relatedTarget;
              if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                setOpenMenu(null);
                setLockedMenu(null);
              }
            }}
          >
            <button type="button" aria-expanded={openMenu==="services"} data-active={servicesActive ? "true" : undefined} aria-controls="desktop-services-menu" onClick={() => toggleMenu("services")}>{messages.nav.services}<ChevronDown size={15} aria-hidden="true"/></button>
            <div className="dropdown-panel dropdown-compact" id="desktop-services-menu">
              <a href={localized("teacher-training/")} aria-current={isActive("teacher-training") ? "page" : undefined}>{messages.nav.training}</a>
              <a href={localized("teacher-outsourcing/")} aria-current={isActive("teacher-outsourcing") ? "page" : undefined}>{messages.nav.outsourcing}</a>
            </div>
          </div>
          <a href={localized("student-life/")} aria-current={isActive("student-life") ? "page" : undefined}>{messages.nav.studentLife}</a>
          <a href={localized("contact/")} aria-current={isActive("contact") ? "page" : undefined}>{messages.nav.contact}</a>
        </nav>
        <div className="nav-actions">
          <div className="language-switcher" role="group" aria-label={messages.labels.language}>
            {(["en","fr","de"] as Locale[]).map((next) => <a key={next} className={next===locale?"active":""} href={languageHref(next)} aria-current={next===locale ? "page" : undefined}>{localeNames[next].slice(0,2)}</a>)}
          </div>
          <a className="nav-apply" href={localized("admissions/")}>{messages.nav.apply}</a>
          <button className="mobile-toggle" type="button" aria-label={mobileOpen?messages.labels.close:messages.labels.menu} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen?<X/>:<Menu/>}
          </button>
        </div>
      </div>
      {mobileOpen && <nav className="mobile-nav" aria-label={messages.labels.mobileNavigation}>
        <a href={localized("")} aria-current={isActive("/") ? "page" : undefined}>{messages.nav.home}</a>
        <a href={localized("about/")} aria-current={isActive("about") ? "page" : undefined}>{messages.nav.about}</a>
        <div className="mobile-nav-course-group">
          <button
            className="mobile-nav-course-toggle"
            type="button"
            aria-expanded={mobileCoursesOpen}
            data-active={coursesActive ? "true" : undefined}
            aria-controls="mobile-course-links"
            onClick={() => setMobileCoursesOpen(!mobileCoursesOpen)}
          >
            {messages.nav.courses}
            <ChevronDown size={18} aria-hidden="true" />
          </button>
          <div className="mobile-course-links" id="mobile-course-links" hidden={!mobileCoursesOpen}>
            <a className="mobile-course-all" href={localized("courses/")} aria-current={isActive("courses/") ? "page" : undefined}>{messages.nav.allCourses}</a>
            {courses.map((course) => (
              <a key={course.slug} href={localized(`courses/${course.slug}/`)} aria-current={isActive(`courses/${course.slug}/`) ? "page" : undefined}>
                <span>{messages.home.courses.names[course.slug]}</span>
                <span lang={course.slug === "japanese" ? "ja" : course.rtl ? "ar" : undefined} dir={course.rtl ? "rtl" : "ltr"}>{course.greeting}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="mobile-nav-service-group">
          <button
            className="mobile-nav-service-toggle"
            type="button"
            aria-expanded={mobileServicesOpen}
            data-active={servicesActive ? "true" : undefined}
            aria-controls="mobile-service-links"
            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
          >
            {messages.nav.services}
            <ChevronDown size={18} aria-hidden="true" />
          </button>
          <div className="mobile-service-links" id="mobile-service-links" hidden={!mobileServicesOpen}>
            <a href={localized("teacher-training/")} aria-current={isActive("teacher-training/") ? "page" : undefined}>{messages.nav.training}</a>
            <a href={localized("teacher-outsourcing/")} aria-current={isActive("teacher-outsourcing/") ? "page" : undefined}>{messages.nav.outsourcing}</a>
          </div>
        </div>
        <a href={localized("student-life/")} aria-current={isActive("student-life") ? "page" : undefined}>{messages.nav.studentLife}</a>
        <a href={localized("contact/")} aria-current={isActive("contact") ? "page" : undefined}>{messages.nav.contact}</a>
        <div className="mobile-language-switcher" role="group" aria-label={messages.labels.language}>
          <span className="mobile-language-label">{messages.labels.language}</span>
          {(["en", "fr", "de"] as Locale[]).map((next) => (
            <a
              key={next}
              className={next === locale ? "active" : ""}
              href={languageHref(next)}
              aria-current={next === locale ? "page" : undefined}
            >
              {localeNames[next]}
            </a>
          ))}
        </div>
      </nav>}
    </header>
  );
}
