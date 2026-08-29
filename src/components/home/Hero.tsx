import { ArrowUpRight } from "lucide-react";
import { siteCopy, type Language } from "@/lib/i18n";
import Link from "next/link";

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero, proof } = siteCopy[lang];
  return (
    <>
      <section className="hero-system">
        <div className="hero-inner">
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            {residentCount} {hero.online} — {hero.location}
          </div>
          <h1 className="hero-display">
            {hero.title}
            <br />
            <span>{hero.subtitle}</span>
          </h1>
          <p className="hero-sub">{hero.body}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn-pill">
              {lang === "ko" ? "함께하기" : "Join the house"} <ArrowUpRight aria-hidden="true" />
            </a>
            <Link href={lang === "ko" ? "/album?lang=ko" : "/album"} className="btn-ghost">
              {hero.cta}
            </Link>
          </div>
        </div>
        <div className="hero-media">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/photos/house-dinner.webp"
            aria-hidden="true"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="hero-media-meta">
            <span className="meta">CAPTURE_001 / HOUSE IN MOTION</span>
            <span className="meta">SEOUL, KR</span>
          </div>
        </div>
      </section>
      <section className="proof-strip" aria-label="House summary">
        <div className="proof-shell">
          <div><span className="meta">01 / {proof.format}</span><strong>{proof.residency}</strong></div>
          <div><span className="meta">02 / {proof.residents}</span><strong>{residentCount} {proof.people}</strong></div>
          <div><span className="meta">03 / {proof.location}</span><strong>{proof.city}</strong></div>
          <div><span className="meta">04 / {proof.status}</span><strong className="online"><span className="status-dot" /> {proof.open}</strong></div>
        </div>
      </section>
    </>
  );
}
