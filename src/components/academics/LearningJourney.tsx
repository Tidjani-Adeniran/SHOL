"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Messages } from "@/i18n/messages";

const levelIds = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;

export function LearningJourney({
  locale,
  messages,
}: {
  locale: "en" | "fr" | "de";
  messages: Messages["home"]["journey"];
}) {
  const levels = levelIds.map((id) => messages.levels[id]);
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const item = levels[active];

  const focusTab = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  };

  return (
    <section className="section journey-section" aria-labelledby="journey-title">
      <p className="eyebrow">{messages.eyebrow}</p>
      <h2 id="journey-title">{messages.title}</h2>
      <div className="journey-tabs" role="tablist" aria-label={messages.tabLabel}>
        {levels.map((level, index) => (
          <button
            type="button"
            role="tab"
            id={`journey-tab-${levelIds[index]}`}
            aria-controls="journey-panel"
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            ref={(element) => { tabRefs.current[index] = element; }}
            key={level.level}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                focusTab((index + 1) % levels.length);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                focusTab((index - 1 + levels.length) % levels.length);
              }
              if (event.key === "Home") {
                event.preventDefault();
                focusTab(0);
              }
              if (event.key === "End") {
                event.preventDefault();
                focusTab(levels.length - 1);
              }
            }}
          >
            {level.level}
          </button>
        ))}
      </div>
      <div className="journey-panel" id="journey-panel" role="tabpanel" aria-labelledby={`journey-tab-${levelIds[active]}`} tabIndex={0}>
        <strong>{item.level}</strong>
        <div>
          <h3>{item.name}</h3>
          <p>{item.copy}</p>
          <span>{item.duration}</span>
        </div>
        <a href={`/${locale}/admissions/`}>
          {messages.admissions}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
      <p className="journey-note">{messages.note}</p>
    </section>
  );
}
