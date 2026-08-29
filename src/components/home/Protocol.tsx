import { AudioWaveform, FlaskConical, MoonStar, UtensilsCrossed } from "lucide-react";
import { SectionHead, SectionIndex } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

const rhythmIcons = [MoonStar, FlaskConical, UtensilsCrossed, AudioWaveform];

export function Protocol({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].protocol;

  return (
    <section id="protocol" className="band">
      <div className="shell">
        <SectionIndex index="04">
          {lang === "ko" ? "생활 원칙 / 04개 항목" : "PROTOCOL / 04 RULES"}
        </SectionIndex>
        <SectionHead
          kicker={copy.kicker}
          title={lang === "ko" ? "신뢰 높은 공간을 위한 작은 원칙." : "Small rules for a high-trust room."}
          lede={copy.body}
        />
        <ol className="frame protocol-frame">
          {copy.rules.map(([number, title, description]) => (
            <li className="protocol-rule" key={number}>
              <span className="meta">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <ol className="frame rhythm-frame">
          {copy.rhythms.map((rhythm, index) => {
            const Icon = rhythmIcons[index];
            return (
              <li className="rhythm-cell" key={rhythm.command}>
                <Icon size={32} strokeWidth={1.5} className="icon-mark" aria-hidden="true" />
                <h3>{rhythm.label}</h3>
                <p>{rhythm.detail}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
