import Image from "next/image";
import Link from "next/link";
import { DisplayMarker } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

const heroFrames = [
  {
    src: "/photos/house-dinner.webp",
    alt: "Shared dinner around the long table at VYV House",
    captionEn: "Evening dinner at the long table.",
    captionKo: "긴 식탁에서 나눈 저녁.",
  },
  {
    src: "/photos/house-table.webp",
    alt: "Friends gathered around the house table",
    captionEn: "Conversation after the workday.",
    captionKo: "작업이 끝난 뒤의 대화.",
  },
  {
    src: "/photos/house-fireplace.webp",
    alt: "Fireplace corner at VYV House",
    captionEn: "Quiet heat in the living room.",
    captionKo: "거실의 고요한 온기.",
  },
] as const;

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero, proof } = siteCopy[lang];

  return (
    <section className="hero-system">
      <div className="image-row image-row--3 image-row--bleed">
        {heroFrames.map((frame, index) => (
          <figure className="photo-frame" key={frame.src}>
            <div className="photo-frame__media photo-frame__media--hero">
              {index === 0 ? (
                <video autoPlay muted loop playsInline poster={frame.src} aria-hidden="true">
                  <source src="/hero-video.mp4" type="video/mp4" />
                </video>
              ) : (
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 700px) 100vw, 33vw"
                />
              )}
            </div>
            <figcaption className="caption">
              {lang === "ko" ? frame.captionKo : frame.captionEn}
            </figcaption>
          </figure>
        ))}
      </div>

      <DisplayMarker>VYV</DisplayMarker>

      <div className="hero-intro-band">
        <p className="hero-kicker">{hero.label}</p>
        <p className="hero-lede">
          {hero.title} {hero.subtitle}
        </p>
        <p className="intro-copy" style={{ padding: 0 }}>
          {hero.body}
        </p>
        <p className="hero-meta-line">
          <span>{hero.location}</span>
          <span>
            {residentCount} {hero.online}
          </span>
          <span>{proof.residency}</span>
          <Link href={lang === "ko" ? "/album?lang=ko" : "/album"}>{hero.cta}</Link>
          <a href="#contact">{lang === "ko" ? "함께하기" : "Join the house"}</a>
        </p>
      </div>
    </section>
  );
}
