import { siteCopy, type Language } from "@/lib/i18n";
import { DisplayWord, Photo } from "./Photo";

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero, captions, marks, proof } = siteCopy[lang];

  return (
    <section className="surface-bone" aria-label={hero.label}>
      <div className="image-row image-row-3 image-row-hero">
        <Photo
          src="/photos/house-dinner.webp"
          alt={lang === "ko" ? "VYV House에서 늦은 저녁을 나누는 사람들" : "Residents sharing a late dinner at VYV House"}
          caption={captions.motion}
          videoSrc="/hero-video.mp4"
          priority
          sizes="(max-width: 700px) 100vw, 33vw"
        />
        <Photo
          src="/photos/house-table.webp"
          alt={lang === "ko" ? "VYV House의 긴 식탁" : "The long table at VYV House"}
          caption={captions.table}
          priority
          sizes="(max-width: 700px) 100vw, 33vw"
        />
        <Photo
          src="/photos/house-fireplace.webp"
          alt={lang === "ko" ? "벽난로 앞에 모인 사람들" : "Residents sitting together by the fireplace"}
          caption={captions.fireplace}
          priority
          sizes="(max-width: 700px) 100vw, 33vw"
        />
      </div>
      <DisplayWord>{marks.vyv}</DisplayWord>
      <div className="band">
        <p className="intro">
          {hero.headline} {hero.body} {hero.location}. {residentCount} {hero.online}. {proof.residency}.
        </p>
      </div>
    </section>
  );
}
