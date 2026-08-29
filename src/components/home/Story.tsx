import Image from "next/image";
import type { CSSProperties } from "react";
import { siteCopy, type Language } from "@/lib/i18n";

export function Story({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].story;
  const plates =
    lang === "ko"
      ? [
          { src: "/photos/house-session.webp", caption: "가까이 살아갑니다 — 함께 보내는 시간", alt: "VYV House에서 함께 시간을 보내는 사람들" },
          { src: "/photos/house-desk.webp", caption: "깊이 몰입합니다 — 작업 책상", alt: "VYV House에서 프로젝트에 몰입하는 작업 공간" },
          { src: "/photos/house-studio.webp", caption: "맥락을 나눕니다 — 스튜디오", alt: "VYV House에서 작업의 맥락을 나누는 빌더들" },
        ]
      : [
          { src: "/photos/house-session.webp", caption: "Live close — time spent together", alt: "People spending time together at VYV House" },
          { src: "/photos/house-desk.webp", caption: "Build with focus — the working desk", alt: "A focused workspace at VYV House" },
          { src: "/photos/house-studio.webp", caption: "Share context — the studio", alt: "Builders sharing context at VYV House" },
        ];

  return (
    <section aria-label={lang === "ko" ? "하우스 이야기" : "House story"}>
      <div className="rust-panel">
        <div className="panel-columns">
          <h2 className="subheading">{copy.headline}</h2>
          <p>{copy.p1}</p>
          <p>
            {copy.p2} {copy.signal.join(" ")} {copy.signalBody}
          </p>
        </div>
      </div>

      <div className="plate-row" style={{ "--plates": 3, "--plate-height": "56vh" } as CSSProperties}>
        {plates.map((plate) => (
          <figure key={plate.src}>
            <div className="plate-media">
              <Image
                src={plate.src}
                alt={plate.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
              />
            </div>
            <figcaption>{plate.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
