import { ArrowUpRight, MapPin } from "lucide-react";
import { siteCopy, type Language } from "@/lib/i18n";
import Link from "next/link";
import { DotMap } from "./DotMap";

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero, proof } = siteCopy[lang];
  return (
    <>
      <section className="hero-system">
        <div className="shell hero-copy">
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            {residentCount} {hero.online}
          </div>
          <h1 className="display">{hero.title}</h1>
          <p className="subhead">{hero.subtitle}</p>
          <p className="hero-lead">{hero.body}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn-pill">
              {lang === "ko" ? "함께하기" : "Start now"} <ArrowUpRight size={14} />
            </a>
            <Link href={lang === "ko" ? "/album?lang=ko" : "/album"} className="btn-ghost">{hero.cta}</Link>
          </div>
          <div className="hero-meta">
            <span><MapPin size={14} strokeWidth={1.5} /> {hero.location}</span>
            <span>{proof.residency}</span>
          </div>
        </div>
        <DotMap />
      </section>
      <section className="proof-strip shell" aria-label="House summary">
        <div><span>01 / {proof.format}</span><strong>{proof.residency}</strong></div>
        <div><span>02 / {proof.residents}</span><strong>{residentCount} {proof.people}</strong></div>
        <div><span>03 / {proof.location}</span><strong>{proof.city}</strong></div>
        <div><span>04 / {proof.status}</span><strong className="online"><span className="status-dot" /> {proof.open}</strong></div>
      </section>
    </>
  );
}
