import { DisplayMarker } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Protocol({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].protocol;
  return (
    <section id="protocol" className="bone-panel protocol-section">
      <DisplayMarker>{lang === "ko" ? "원칙" : "RULES"}</DisplayMarker>
      <p className="intro-copy">{copy.body}</p>
      <ol className="protocol-list" style={{ marginTop: 40 }}>
        {copy.rules.map(([number, title, description]) => (
          <li key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      <div className="rhythm-grid">
        {copy.rhythms.map((rhythm) => (
          <div key={rhythm.command}>
            <code>{rhythm.command}</code>
            <h3>{rhythm.label}</h3>
            <p>{rhythm.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
