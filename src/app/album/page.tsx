import Image from "next/image";
import Link from "next/link";
import { albumPhotos } from "@/data/album";
import type { Language } from "@/lib/i18n";

export const metadata = {
  title: "House album — VYV House",
  description: "A chronological record of life and work at VYV House in Seoul.",
};

const monthFormatters = {
  en: new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }),
  ko: new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", timeZone: "UTC" }),
};
const dateFormatters = {
  en: new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" }),
  ko: new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "UTC" }),
};

export default async function AlbumPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "ko" ? "ko" : "en";
  const groups = Map.groupBy(albumPhotos, (photo) => photo.capturedAt.slice(0, 7));
  const copy =
    lang === "ko"
      ? {
          back: "홈으로",
          intro: "함께 살고, 만들고, 나눈 시간들을 촬영일 순서로 기록합니다.",
          count: `${albumPhotos.length}장의 기록`,
          closing: "집은 함께 만든 순간들로 기억됩니다.",
        }
      : {
          back: "Back home",
          intro: "A chronological record of living, building, and sharing a house in Seoul.",
          count: `${albumPhotos.length} photographs`,
          closing: "A house is remembered through the moments made together.",
        };
  const homeHref = lang === "ko" ? "/?lang=ko" : "/";

  return (
    <main className="monograph" lang={lang}>
      <header className="mono-nav">
        <Link className="site-word" href={homeHref}>
          VYV HOUSE
        </Link>
        <nav aria-label={lang === "ko" ? "주요 메뉴" : "Main navigation"}>
          <Link href={homeHref}>{copy.back}</Link>
        </nav>
        <div className="lang-links caption" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
          <Link href="/album" aria-current={lang === "en" ? "page" : undefined}>EN</Link>
          {" / "}
          <Link href="/album?lang=ko" aria-current={lang === "ko" ? "page" : undefined}>KO</Link>
        </div>
      </header>

      <div className="section-marker">
        <h1 className="display-word">ALBUM</h1>
        <span className="marker-note">
          {copy.intro} {copy.count}.
        </span>
      </div>

      {[...groups.entries()].map(([month, photos], groupIndex) => (
        <section key={month} aria-labelledby={`month-${month}`}>
          <div className="section-marker">
            <h2 className="subheading" id={`month-${month}`}>
              {monthFormatters[lang].format(new Date(`${month}-01T00:00:00Z`))}
            </h2>
            <span className="marker-note">
              {photos.length} {lang === "ko" ? "장" : "images"}
            </span>
          </div>
          <div className="album-sheet">
            {photos.map((photo, index) => (
              <figure key={photo.id}>
                <a href={photo.src} target="_blank" rel="noreferrer">
                  <div className="plate-media">
                    <Image
                      src={photo.src}
                      alt=""
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                      loading={groupIndex === 0 && index < 3 ? "eager" : "lazy"}
                    />
                  </div>
                </a>
                <figcaption>
                  <span>{dateFormatters[lang].format(new Date(photo.capturedAt))}</span>
                  <span>{photo.id.replace("img_", "FRAME ")}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}

      <section className="rust-panel">
        <div className="panel-columns">
          <h2 className="subheading">{copy.closing}</h2>
          <p>
            VYV HOUSE / SEOUL — <Link href={homeHref}>{copy.back}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
