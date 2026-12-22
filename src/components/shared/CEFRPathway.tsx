import type { Messages } from "@/i18n/messages";

const levelIds = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;

export function CEFRPathway({
  copy,
  className = "",
}: {
  copy: Messages["home"]["journey"];
  className?: string;
}) {
  const levels = levelIds.map((id) => copy.levels[id]);

  return (
    <section className={`cefr-pathway ${className}`} aria-labelledby="cefr-pathway-title">
      <div className="cefr-pathway-inner">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="cefr-pathway-title">{copy.title}</h2>
        <ol className="cefr-pathway-list">
          {levels.map((level, index) => (
            <li key={level.level}>
              <span className="cefr-pathway-number">0{index + 1}</span>
              <strong>{level.level}</strong>
              <h3>{level.name}</h3>
              <p>{level.copy}</p>
              <span className="cefr-pathway-duration">{level.duration}</span>
            </li>
          ))}
        </ol>
        <p className="cefr-pathway-note">{copy.note}</p>
      </div>
    </section>
  );
}
