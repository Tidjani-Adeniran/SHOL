"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const levels = [
  {level:"A1",name:"Beginner",copy:"Introductions and simple questions",duration:"2 months scheduled"},
  {level:"A2",name:"Elementary",copy:"Daily routines and directions",duration:"4 months cumulative"},
  {level:"B1",name:"Intermediate",copy:"Travel and personal experiences",duration:"6 months cumulative"},
  {level:"B2",name:"Upper intermediate",copy:"Opinions and explanations",duration:"8 months cumulative"},
  {level:"C1",name:"Advanced",copy:"Academic and professional communication",duration:"10 months cumulative"},
  {level:"C2",name:"Proficient",copy:"Complex information and precision",duration:"12 months cumulative"},
] as const;

export function LearningJourney({ locale }: { locale: "en"|"fr"|"de" }) {
  const [active, setActive] = useState(0);
  const item = levels[active];
  return (
    <section className="section journey-section" aria-labelledby="journey-title">
      <p className="eyebrow">CEFR learning journey</p>
      <h2 id="journey-title">Choose your level</h2>
      <div className="journey-tabs" role="tablist" aria-label="CEFR levels">
        {levels.map((level,index)=><button type="button" role="tab" aria-selected={active===index} key={level.level} onClick={()=>setActive(index)} onKeyDown={(event)=>{if(event.key==="ArrowRight") setActive((index+1)%levels.length); if(event.key==="ArrowLeft") setActive((index-1+levels.length)%levels.length);}}>{level.level}</button>)}
      </div>
      <div className="journey-panel" role="tabpanel">
        <strong>{item.level}</strong><div><h3>{item.name}</h3><p>{item.copy}</p><span>{item.duration}</span></div><a href={`/${locale}/admissions/`}>Check admission <ArrowRight size={16}/></a>
      </div>
      <p className="journey-note">Scheduled durations are not guarantees of proficiency. Placement and availability are confirmed by admissions.</p>
    </section>
  );
}
