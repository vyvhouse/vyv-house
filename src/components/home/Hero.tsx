import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { siteCopy, type Language } from "@/lib/i18n";

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero, proof } = siteCopy[lang];
  const captions =
    lang === "ko"
      ? {
          film: "하우스의 하루 — 영상 기록",
          dinner: "저녁 식탁, 공용 주방",
          table: "긴 테이블에 모인 사람들",
        }
      : {
          film: "A day in the house — moving record",
          dinner: "Dinner at the shared kitchen",
          table: "Gathered around the long table",
        };

  return (
    <section id="hero" aria-label="VYV House">
      <div className="plate-row" style={{ "--plates": 3, "--plate-height": "66vh" } as CSSProperties}>
        <figure>
          <div className="plate-media">
            <video autoPlay muted loop playsInline poster="/photos/house-dinner.webp">
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
          </div>
          <figcaption>{captions.film}</figcaption>
        </figure>
        <figure>
          <div className="plate-media">
            <Image
              src="/photos/house-dinner.webp"
              alt={lang === "ko" ? "VYV House의 저녁 식사" : "Dinner at VYV House"}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
              priority
            />
          </div>
          <figcaption>{captions.dinner}</figcaption>
        </figure>
        <figure>
          <div className="plate-media">
            <Image
              src="/photos/house-table.webp"
              alt={lang === "ko" ? "VYV House의 긴 테이블" : "The long table at VYV House"}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
              priority
            />
          </div>
          <figcaption>{captions.table}</figcaption>
        </figure>
      </div>

      <div className="section-marker">
        <h1 className="display-word">VYV HOUSE</h1>
        <span className="marker-note">
          {hero.title} {hero.subtitle} — {hero.description}
        </span>
      </div>

      <div className="intro-passage">
        <p>
          {hero.headline} {hero.body}
        </p>
        <span className="caption">
          {proof.residency} · {residentCount} {proof.people} · {proof.city} ·{" "}
          <Link href={lang === "ko" ? "/album?lang=ko" : "/album"}>{hero.cta}</Link>
        </span>
      </div>
    </section>
  );
}
