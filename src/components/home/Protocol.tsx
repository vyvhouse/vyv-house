import Image from "next/image";
import type { CSSProperties } from "react";
import { siteCopy, type Language } from "@/lib/i18n";

export function Protocol({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].protocol;
  const plates =
    lang === "ko"
      ? [
          { src: "/photos/house-fireplace.webp", caption: "벽난로 곁의 저녁", alt: "VYV House 벽난로 주변에 모인 사람들" },
          { src: "/photos/house-workstation.webp", caption: "밤의 워크스테이션", alt: "VYV House에서 프로젝트가 돌아가는 워크스테이션" },
          { src: "/photos/house-demo-group.webp", caption: "데모가 끝난 뒤", alt: "데모를 마친 뒤 함께 모인 빌더들" },
        ]
      : [
          { src: "/photos/house-fireplace.webp", caption: "Evenings by the fireplace", alt: "People gathered by the fireplace at VYV House" },
          { src: "/photos/house-workstation.webp", caption: "The workstation at night", alt: "A workstation running projects at VYV House" },
          { src: "/photos/house-demo-group.webp", caption: "After the demo", alt: "Builders together after a demo at VYV House" },
        ];

  return (
    <section id="protocol" aria-label={copy.headline}>
      <div className="section-marker">
        <h2 className="display-word">PROTOCOL</h2>
        <span className="marker-note">
          {copy.headline} {copy.body}
        </span>
      </div>

      <div className="rust-panel">
        <div className="panel-columns">
          {copy.rules.map(([number, title, detail]) => (
            <p key={number}>
              {number} — {title}. {detail}
            </p>
          ))}
        </div>
        <div className="panel-columns" style={{ marginTop: "var(--section-gap)" }}>
          {copy.rhythms.map((rhythm) => (
            <p key={rhythm.command}>
              {rhythm.label}. {rhythm.detail}
            </p>
          ))}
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
