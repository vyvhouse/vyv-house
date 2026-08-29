import { ArrowUpRight, MapPin } from "lucide-react";
import { siteCopy, type Language } from "@/lib/i18n";
import Link from "next/link";

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero, proof } = siteCopy[lang];
  return (
    <>
      <section className="hero-system">
        <video
          className="hero-film"
          autoPlay
          muted
          loop
          playsInline
          poster="/photos/house-dinner.webp"
          aria-hidden="true"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-film-wash" />
        <div className="hero-content">
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            {residentCount} {hero.online}
          </div>
          <p className="hero-kicker">{hero.label}</p>
          <h1 className="hero-display">
            {hero.title} <em>{hero.subtitle}</em>
          </h1>
          <p className="hero-sub">{hero.headline}</p>
          <p className="hero-body">{hero.body}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn-pill">
              {lang === "ko" ? "함께하기" : "Start now"} <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
            <Link href={lang === "ko" ? "/album?lang=ko" : "/album"} className="btn-ghost">
              {hero.cta}
            </Link>
          </div>
          <div className="hero-meta-row">
            <span>
              <MapPin size={13} strokeWidth={1.5} /> {hero.location}
            </span>
            <span>{proof.open}</span>
          </div>
        </div>
      </section>
      <section className="proof-strip" aria-label="House summary">
        <div>
          <span>01 / {proof.format}</span>
          <strong>{proof.residency}</strong>
        </div>
        <div>
          <span>02 / {proof.residents}</span>
          <strong>
            {residentCount} {proof.people}
          </strong>
        </div>
        <div>
          <span>03 / {proof.location}</span>
          <strong>{proof.city}</strong>
        </div>
        <div>
          <span>04 / {proof.status}</span>
          <strong className="online">
            <span className="status-dot" /> {proof.open}
          </strong>
        </div>
      </section>
    </>
  );
}
