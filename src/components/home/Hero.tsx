import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteCopy, type Language } from "@/lib/i18n";
import { WorldDotMap } from "./WorldDotMap";

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero } = siteCopy[lang];

  return (
    <section className="hero">
      <div className="hero-shell shell">
        <p className="badge">
          <i aria-hidden="true" />
          {residentCount} {hero.online}
        </p>
        <h1>
          {hero.title} <span>{hero.subtitle}</span>
        </h1>
        <p className="hero-sub">{hero.body}</p>
        <div className="hero-actions">
          <a className="pill" href="#contact">
            {lang === "ko" ? "함께하기" : "Join the house"}
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <Link className="ghost" href={lang === "ko" ? "/album?lang=ko" : "/album"}>
            {hero.cta}
          </Link>
        </div>
        <p className="hero-place meta">
          <MapPin size={14} strokeWidth={1.5} className="icon-mark" aria-hidden="true" />
          {hero.location}
        </p>
      </div>
      <WorldDotMap label={lang === "ko" ? "서울" : "Seoul"} />
    </section>
  );
}

export function IndexStrip({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { proof } = siteCopy[lang];
  const cells = [
    { label: proof.format, value: proof.residency },
    { label: proof.residents, value: `${residentCount} ${proof.people}` },
    { label: proof.location, value: proof.city },
    { label: proof.status, value: proof.open, live: true },
  ];

  return (
    <section className="index-strip" aria-label={lang === "ko" ? "하우스 요약" : "House summary"}>
      <div className="frame shell">
        {cells.map((cell, index) => (
          <div className="index-cell" key={cell.label}>
            <span className="meta">
              {String(index + 1).padStart(2, "0")} / {cell.label}
            </span>
            {cell.live ? (
              <strong className="online">
                <i aria-hidden="true" />
                {cell.value}
              </strong>
            ) : (
              <strong>{cell.value}</strong>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
