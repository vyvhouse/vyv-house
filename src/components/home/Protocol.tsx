import { DisplayWord } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Protocol({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].protocol;
  return (
    <section id="protocol" className="bone-panel">
      <DisplayWord>PROTOCOL</DisplayWord>
      <div className="section-intro">
        <p className="subheading">{copy.headline}</p>
        <p className="body-sm">{copy.body}</p>
      </div>
      <ol className="protocol-list">
        {copy.rules.map(([number, title, description]) => (
          <li key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      <div className="rhythm-terminal">
        <div className="rhythm-head">{lang === "ko" ? "하우스 리듬" : "House rhythms"}</div>
        <div className="rhythm-grid">
          {copy.rhythms.map((rhythm) => (
            <div key={rhythm.command}>
              <code>{rhythm.command}</code>
              <h3>{rhythm.label}</h3>
              <p>{rhythm.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
