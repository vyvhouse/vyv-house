import Image from "next/image";
import Link from "next/link";
import { DisplayWord } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

const heroFrames = [
  {
    src: "/photos/house-table.webp",
    alt: "Friends gathered around the long table at VYV House",
    captionEn: "Shared table — evenings begin here.",
    captionKo: "긴 식탁 — 저녁은 여기서 시작됩니다.",
  },
  {
    src: "/photos/house-session.webp",
    alt: "Builders gathered for a work session at VYV House",
    captionEn: "Work session — proximity as infrastructure.",
    captionKo: "작업 세션 — 가까움이 인프라가 됩니다.",
  },
  {
    src: "/photos/house-desk.webp",
    alt: "A focused desk setup at VYV House",
    captionEn: "Deep work — quiet hours hold.",
    captionKo: "몰입 작업 — 고요한 시간이 지켜집니다.",
  },
] as const;

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero, proof } = siteCopy[lang];

  return (
    <section className="hero-system bone-panel">
      <div className="image-row is-hero" aria-label={lang === "ko" ? "하우스 사진" : "House photographs"}>
        {heroFrames.map((frame, index) => (
          <figure key={frame.src}>
            <div className="photo-frame">
              {index === 1 ? (
                <video autoPlay muted loop playsInline poster={frame.src} aria-hidden="true">
                  <source src="/hero-video.mp4" type="video/mp4" />
                </video>
              ) : (
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 700px) 100vw, 33vw"
                />
              )}
            </div>
            <figcaption className="photo-caption">
              {lang === "ko" ? frame.captionKo : frame.captionEn}
            </figcaption>
          </figure>
        ))}
      </div>

      <DisplayWord>VYV</DisplayWord>

      <div className="section-intro">
        <p className="subheading">
          {hero.title} {hero.subtitle}
        </p>
        <p className="body-sm">{hero.body}</p>
        <div className="hero-meta-row">
          <span>{hero.location}</span>
          <span>
            {residentCount} {hero.online}
          </span>
          <Link href={lang === "ko" ? "/album?lang=ko" : "/album"}>{hero.cta}</Link>
          <a href="#contact">{lang === "ko" ? "함께하기" : "Join the house"}</a>
        </div>
      </div>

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
          <strong>
            <span className="status-dot" />
            {proof.open}
          </strong>
        </div>
      </section>
    </section>
  );
}
