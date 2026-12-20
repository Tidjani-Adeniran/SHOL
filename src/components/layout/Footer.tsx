import Image from "next/image";
import { courses } from "@/data/courses";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/messages";

export function Footer({ locale, messages }: { locale: Locale; messages: {nav:Record<string,string>} }) {
  const p = (path: string) => `/${locale}/${path}`;
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Image src="/images/branding/SHOL-HOLA.png" alt="SHOL" width={180} height={180}/>
          <p>Languages Open New Opportunities.</p>
        </div>
        <div><h2>Courses</h2>{courses.map((c)=><a key={c.slug} href={p(`courses/${c.slug}/`)}>{c.name}</a>)}</div>
        <div><h2>{messages.nav.services}</h2><a href={p("teacher-training/")}>{messages.nav.training}</a><a href={p("teacher-outsourcing/")}>{messages.nav.outsourcing}</a><a href={p("admissions/")}>{messages.nav.apply}</a></div>
        <div><h2>Contact</h2><address>{siteConfig.address}</address><a href={siteConfig.phoneHref}>{siteConfig.phone}</a><a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.name}</span><a href={p("privacy/")}>Privacy</a><a href={p("terms/")}>Terms</a><a href={p("faq/")}>FAQ</a></div>
    </footer>
  );
}
