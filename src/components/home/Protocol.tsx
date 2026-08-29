import { Marker } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Protocol({ lang }: { lang: Language }) {
  const { protocol, markers } = siteCopy[lang];

  return (
    <section id="protocol" className="band band-rust" aria-labelledby="protocol-marker">
      <p className="caption">{protocol.label}</p>
      <ol className="rules">
        {protocol.rules.map(([number, title, description]) => (
          <li key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      <Marker id="protocol-marker">{markers.protocol}</Marker>
    </section>
  );
}
