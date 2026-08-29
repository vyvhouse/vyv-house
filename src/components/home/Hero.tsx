import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { siteCopy, type Language } from "@/lib/i18n";
import Link from "next/link";

function DotMap() {
  return (
    <svg className="dot-map" viewBox="0 0 1200 430" role="img" aria-label="A dotted world map">
      <defs>
        <pattern id="world-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.8" fill="currentColor" />
        </pattern>
      </defs>
      <g fill="url(#world-dots)">
        <path d="M86 86 130 54l74 3 33 26 64 8 36 39-18 29-43 9-24 42-48 10-32-19-47 4-34-31-39-10-20-44 50-34Z" />
        <path d="m252 230 47 12 35 44-6 48-24 57-29 28-19-48-22-32 6-48-26-36 38-25Z" />
        <path d="m478 83 56-26 70 12 36-20 79 15 56-12 56 33 83 13 72 46-17 29-71 3-47 35-55-8-39 22-51-31-48 8-35-39-46 5-37-25-75 8-32-32 44-37Z" />
        <path d="m538 213 65-12 54 31 19 57-26 56-44 61-39-15-17-58-39-36 8-53 19-31Z" />
        <path d="m934 292 46-26 63 13 38 39-28 39-66 13-55-33 2-45Z" />
        <path d="m411 72 20-17 22 8-4 23-29 5-9-19Zm633 141 35-14 29 17-18 24-38-2-8-25Z" />
      </g>
    </svg>
  );
}

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero, proof } = siteCopy[lang];
  return (
    <>
      <section className="hero-system">
        <div className="hero-grid" aria-hidden="true" />
        <div className="cursor-heading">
          <div className="hero-status"><span className="status-dot" /> {proof.open}</div>
          <span>{hero.label} / SEOUL</span>
          <h1>{hero.title}</h1>
          <p><em>{hero.subtitle}</em></p>
          <small>{hero.description}</small>
        </div>
        <DotMap />
        <div className="hero-foot">
          <div className="hero-intro">
            <p>{hero.body}</p>
            <div className="hero-actions">
              <a href="#contact" className="hero-primary">{lang === "ko" ? "함께하기" : "Join the house"} <ArrowUpRight size={15} /></a>
              <Link href={lang === "ko" ? "/album?lang=ko" : "/album"} className="hero-secondary">{hero.cta}</Link>
            </div>
          </div>
          <div className="hero-meta">
            <span><MapPin size={13} /> {hero.location}</span>
            <span>{residentCount} {hero.online}</span>
          </div>
          <a className="hero-scroll" href="#residents" aria-label={lang === "ko" ? "계속 보기" : "Explore the house"}><ArrowDown size={18} /></a>
        </div>
      </section>
      <section className="proof-strip" aria-label="House summary">
        <div><span>01 / {proof.format}</span><strong>{proof.residency}</strong></div>
        <div><span>02 / {proof.residents}</span><strong>{residentCount} {proof.people}</strong></div>
        <div><span>03 / {proof.location}</span><strong>{proof.city}</strong></div>
        <div><span>04 / {proof.status}</span><strong className="online"><span className="status-dot" /> {proof.open}</strong></div>
      </section>
    </>
  );
}
