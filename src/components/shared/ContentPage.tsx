import { ArrowRight } from "lucide-react";
import { courses } from "@/data/courses";
import type { Locale } from "@/i18n/messages";

const cefr = [
  ["A1","Beginner","Introductions and simple questions","2 months"],
  ["A2","Elementary","Daily routines and directions","4 months"],
  ["B1","Intermediate","Travel and personal experiences","6 months"],
  ["B2","Upper intermediate","Opinions and explanations","8 months"],
  ["C1","Advanced","Academic and professional communication","10 months"],
  ["C2","Proficient","Complex information and precision","12 months"],
] as const;

export function ContentPage({ locale, slug }: { locale: Locale; slug: string[] }) {
  const p = (path: string) => `/${locale}/${path}`;
  const course = slug[0] === "courses" ? courses.find((item) => item.slug === slug[1]) : undefined;
  const key = course ? `courses/${course.slug}` : slug.join("/");
  const title = course ? `${course.name} Courses` : key.split("/").pop()!.replace(/-/g," ").replace(/\b\w/g,(c)=>c.toUpperCase());

  if (course) return (
    <article className="content-page">
      <header className="page-header"><p className="eyebrow">Course · {course.name}</p><h1 dir={course.rtl?"rtl":"ltr"}>{course.greeting}</h1><p>Discover {course.name} through practical, structured learning in Kasoa or online.</p><div className="button-row"><a className="button button-primary" href={p("admissions/")}>Apply for this course</a><a className="button button-secondary" href="https://wa.me/233542223107" target="_blank" rel="noreferrer">Ask on WhatsApp</a></div></header>
      <section className="content-grid">
        <div><h2>Why learn {course.name}?</h2><p>{course.name} can open routes to travel, education, relationships and professional communication. Lessons focus on useful language you can practise and reuse.</p><h2>What you will learn</h2><ul><li>Listening and clear pronunciation</li><li>Speaking for practical situations</li><li>Reading and writing skills</li><li>Vocabulary, grammar and cultural context</li></ul></div>
        <aside className="info-panel"><h2>Course information</h2><dl><div><dt>Levels</dt><dd>A1–C2 availability confirmed individually</dd></div><div><dt>Formats</dt><dd>In-person, online or hybrid</dd></div><div><dt>Scheduled duration</dt><dd>About 2 months per level</dd></div><div><dt>Admission</dt><dd>Placement and availability confirmed by admissions</dd></div></dl></aside>
      </section>
      <section className="section cefr-section"><h2>CEFR learning journey</h2><div className="cefr-grid">{cefr.map(([level,name,objective,duration])=><article key={level}><strong>{level}</strong><h3>{name}</h3><p>{objective}</p><span>{duration} scheduled</span></article>)}</div></section>
    </article>
  );

  const copy: Record<string,{lede:string;sections:Array<[string,string]>}> = {
    about:{lede:"Simplice House of Languages is a language-learning institution in Kasoa, Ghana.",sections:[["Our purpose","To help learners communicate across borders with practical, structured language education."],["Learning philosophy","Experienced teachers combine guided practice, relevant contexts and clear progression."],["Facilities","SHOL offers free Wi-Fi, air-conditioned classrooms and accommodation enquiries."]]},
    courses:{lede:"Explore eight languages and choose the format that suits your life.",sections:[["Available languages","English, French, German, Spanish, Dutch, Italian, Japanese and Arabic."],["Learning formats","In-person, online and hybrid options, subject to confirmed availability."]]},
    academics:{lede:"Our scheduled learning journey follows the CEFR levels A1 to C2.",sections:[["Placement","A current placement or consultation helps identify the appropriate starting level."],["Progress","Scheduled durations are not guarantees of proficiency; individual progress varies."]]},
    "teacher-training":{lede:"Professional development for educators interested in contemporary language teaching methods.",sections:[["Approach","CLIL/MCA/Pimsleur methodology development, lesson planning and classroom practice."],["Registration","Contact admissions to confirm the next opportunity and availability."]]},
    "teacher-outsourcing":{lede:"SHOL can support schools seeking language teacher placement services.",sections:[["Request a teacher","Share your institution, language, number of teachers and expected start date."],["Confirmation","Candidate requirements, availability and terms are confirmed individually."]]},
    admissions:{lede:"Start an application for a course, format or accommodation enquiry.",sections:[["Application steps","Choose a language and format, then contact admissions to confirm fees, start dates and requirements."],["Application status","Submitting an enquiry or form is not automatic admission."]]},
    "student-life":{lede:"Learn in a practical environment with facilities that support focus and connection.",sections:[["Campus facilities","Free Wi-Fi, air-conditioned classrooms and accommodation availability."],["Approved imagery","No campus or student photographs are presented unless their use has been approved."]]},
    contact:{lede:"Talk to SHOL about courses, admissions or available services.",sections:[["Address","Behind Pink FM, Kasoa, Ghana."],["Phone", " +233 30 396 6615"],["WhatsApp","+233 54 222 3107"]]},
    faq:{lede:"Quick answers to common questions.",sections:[["Which languages are available?","English, French, German, Spanish, Dutch, Italian, Japanese and Arabic."],["How long does a level take?","The schedule is approximately two months per level, with placements confirmed individually."],["How are fees confirmed?","Contact admissions for current fees and start dates."]]},
    privacy:{lede:"Privacy information for this website and connected Google Forms.",sections:[["Data use","Personal information submitted through approved forms is used to respond to your enquiry or application."],["Third-party services","Google Forms, Google Maps and WhatsApp may process information according to their own privacy policies."],["Approval notice","Final privacy wording requires institutional and legal review before publication."]]},
    terms:{lede:"Website terms and application information.",sections:[["Applications","An application or enquiry does not guarantee admission, placement or proficiency."],["Payments","Non-refundable payment wording must be approved and reviewed before publication."],["Website use","Content is for general information and may be updated as availability changes."]]},
  };
  const section = copy[key] ?? {lede:"Discover useful information about SHOL.",sections:[["Course information","Contact admissions to confirm availability, schedules and requirements."]]};

  return (
    <article className="content-page">
      <header className="page-header"><p className="eyebrow">Simplice House of Languages</p><h1>{title}</h1><p>{section.lede}</p></header>
      <section className="content-grid">
        <div>{section.sections.map(([heading,text])=><section className="text-section" key={heading}><h2>{heading}</h2><p>{text}</p></section>)}</div>
        <aside className="info-panel"><h2>Ready to enquire?</h2><p>Confirm availability, fees and start dates directly with admissions.</p><a className="button button-primary" href={p("admissions/")}>Apply or enquire <ArrowRight size={16}/></a><a className="text-link" href="https://wa.me/233542223107" target="_blank" rel="noreferrer">WhatsApp SHOL</a></aside>
      </section>
    </article>
  );
}
