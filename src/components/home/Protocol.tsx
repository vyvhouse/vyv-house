import { siteCopy, type Language } from "@/lib/i18n";
import { DisplayWord } from "./Photo";

export function Protocol({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].protocol;
  const marks = siteCopy[lang].marks;

  return (
    <section id="protocol" className="surface-bone">
      <DisplayWord>{marks.protocol}</DisplayWord>
      <div className="band">
        <p className="intro">{copy.body}</p>
      </div>
      <ol className="rule-list band">
        {copy.rules.map(([number, title, description]) => (
          <li key={number}>
            <h3>
              {number} {title}
            </h3>
            <p className="intro">{description}</p>
          </li>
        ))}
      </ol>
      <ul className="rhythm-list band">
        {copy.rhythms.map((rhythm) => (
          <li key={rhythm.command}>
            <p className="intro">
              {rhythm.label} {rhythm.detail}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
