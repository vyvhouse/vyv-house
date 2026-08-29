import { Plate } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";
import Link from "next/link";

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero } = siteCopy[lang];
  const frames =
    lang === "ko"
      ? [
          { src: "/photos/house-dinner.webp", alt: "VYV House에서 함께하는 저녁", caption: "저녁 식탁" },
          { src: "/photos/house-table.webp", alt: "VYV House의 긴 테이블", caption: "긴 테이블" },
          { src: "/photos/house-fireplace.webp", alt: "벽난로 앞의 거주자들", caption: "늦은 시간, 벽난로" },
        ]
      : [
          { src: "/photos/house-dinner.webp", alt: "Residents sharing dinner at VYV House", caption: "Evening table" },
          { src: "/photos/house-table.webp", alt: "The long table at VYV House", caption: "The long table" },
          { src: "/photos/house-fireplace.webp", alt: "Residents by the fireplace", caption: "Fireplace, late hours" },
        ];

  return (
    <>
      <section className="hero-film" aria-hidden="true">
        <figure className="plate">
          <div className="plate-frame">
            <video autoPlay muted loop playsInline poster="/photos/house-dinner.webp">
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
          </div>
        </figure>
      </section>

      <section className="bone-band">
        <div className="marker">
          <h1 className="display-word">VYV</h1>
        </div>
        <div className="intro">
          <p>
            {hero.title} {hero.subtitle}
          </p>
          <p>{hero.body}</p>
          <div className="quiet-links">
            <span>
              {hero.location} · {residentCount} {hero.online}
            </span>
            <Link href={lang === "ko" ? "/album?lang=ko" : "/album"}>{hero.cta}</Link>
            <a href="mailto:hello@vyv.house">hello@vyv.house</a>
          </div>
        </div>
      </section>

      <section aria-label={lang === "ko" ? "하우스 사진" : "House photographs"}>
        <div className="image-row image-row-3">
          {frames.map((frame, index) => (
            <Plate
              key={frame.src}
              src={frame.src}
              alt={frame.alt}
              caption={frame.caption}
              priority={index < 2}
              sizes="(max-width: 700px) 100vw, 33vw"
            />
          ))}
        </div>
        <div className="marker">
          <h2 className="display-word">HOUSE</h2>
        </div>
      </section>
    </>
  );
}
