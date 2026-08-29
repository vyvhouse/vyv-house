import { siteCopy, type Language } from "@/lib/i18n";

export function Protocol({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].protocol;

  return (
    <section id="protocol" className="bone-band">
      <div className="marker">
        <h2 className="display-word">PROTOCOL</h2>
      </div>
      <div className="running">
        <p>{copy.body}</p>
      </div>
      <ol className="rule-list">
        {copy.rules.map(([number, title, description]) => (
          <li key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      <ol className="rhythm-list">
        {copy.rhythms.map((rhythm) => (
          <li key={rhythm.command}>
            <code>{rhythm.command}</code>
            <h3>{rhythm.label}</h3>
            <p>{rhythm.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
