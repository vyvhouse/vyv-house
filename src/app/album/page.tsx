import Link from "next/link";
import { Plate, Wordmark } from "@/components/home/Brand";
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

export default async function AlbumPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "ko" ? "ko" : "en";
  const groups = Map.groupBy(albumPhotos, (photo) => photo.capturedAt.slice(0, 7));
  const copy =
    lang === "ko"
      ? {
          back: "홈으로",
          intro: "함께 살고, 만들고, 나눈 시간들을 촬영일 순서로 기록합니다.",
          count: `${albumPhotos.length}장의 기록`,
          open: "크게 보기",
          closing: "집은 함께 만든 순간들로 기억됩니다.",
        }
      : {
          back: "Back home",
          intro: "A chronological record of living, building, and sharing a house in Seoul.",
          count: `${albumPhotos.length} photographs`,
          open: "Open image",
          closing: "A house is remembered through the moments made together.",
        };

  return (
    <main className="album-page" lang={lang}>
      <header className="album-header">
        <Link href={lang === "ko" ? "/?lang=ko" : "/"} aria-label={copy.back}>
          <Wordmark />
        </Link>
        <div className="lang-switch" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
          <Link href="/album" aria-current={lang === "en" ? "page" : undefined}>
            EN
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="/album?lang=ko" aria-current={lang === "ko" ? "page" : undefined}>
            KO
          </Link>
        </div>
      </header>

      <section className="bone-band">
        <div className="marker album-marker">
          <h1 className="display-word">ALBUM</h1>
        </div>
        <div className="intro">
          <p>{copy.intro}</p>
          <p>
            {copy.count}. <Link href={lang === "ko" ? "/?lang=ko" : "/"}>{copy.back}</Link>
          </p>
        </div>
      </section>

      <div>
        {[...groups.entries()].map(([month, photos]) => (
          <section className="album-month" key={month} aria-labelledby={`month-${month}`}>
            <div className="marker">
              <h2 className="display-word" id={`month-${month}`}>
                {monthFormatters[lang].format(new Date(`${month}-01T00:00:00Z`))}
              </h2>
            </div>
            <div className="album-grid">
              {photos.map((photo, index) => (
                <a
                  key={photo.id}
                  href={photo.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${copy.open}, ${dateFormatters[lang].format(new Date(photo.capturedAt))}`}
                >
                  <Plate
                    src={photo.src}
                    alt=""
                    caption={dateFormatters[lang].format(new Date(photo.capturedAt))}
                    width={photo.width}
                    height={photo.height}
                    ratio="natural"
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    priority={index < 3}
                  />
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="rust-band">
        <div className="marker">
          <h2 className="display-word">HOUSE</h2>
        </div>
        <div className="intro">
          <p>{copy.closing}</p>
          <div className="quiet-links">
            <Link href={lang === "ko" ? "/?lang=ko" : "/"}>{copy.back}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
