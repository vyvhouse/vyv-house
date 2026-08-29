import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/home/Header";
import { DisplayWord } from "@/components/home/Photo";
import { albumPhotos } from "@/data/album";
import { siteCopy, type Language } from "@/lib/i18n";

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
  const marks = siteCopy[lang].marks;
  const groups = Map.groupBy(albumPhotos, (photo) => photo.capturedAt.slice(0, 7));
  const copy =
    lang === "ko"
      ? {
          title: "하우스 앨범",
          intro: "함께 살고, 만들고, 나눈 시간들을 촬영일 순서로 기록합니다.",
          count: `${albumPhotos.length}장의 기록`,
          open: "크게 보기",
          closing: "집은 함께 만든 순간들로 기억됩니다.",
        }
      : {
          title: "House album",
          intro: "A chronological record of living, building, and sharing a house in Seoul.",
          count: `${albumPhotos.length} photographs`,
          open: "Open image",
          closing: "A house is remembered through the moments made together.",
        };

  const featured = albumPhotos.slice(0, 3);

  return (
    <main className="monograph album-page" lang={lang}>
      <Header lang={lang} album />

      <section className="surface-bone">
        <div className="image-row image-row-3 image-row-hero">
          {featured.map((photo, index) => (
            <figure className="photo" key={photo.id}>
              <div className="photo-frame">
                <Image
                  src={photo.src}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 700px) 100vw, 33vw"
                  priority={index === 0}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <figcaption className="caption">{dateFormatters[lang].format(new Date(photo.capturedAt))}</figcaption>
            </figure>
          ))}
        </div>
        <DisplayWord>{marks.album}</DisplayWord>
        <div className="band">
          <p className="intro">
            {copy.intro} {copy.count}.
          </p>
        </div>
      </section>

      {[...groups.entries()].map(([month, photos]) => (
        <section className="surface-bone album-month" key={month} aria-labelledby={`month-${month}`}>
          <div className="album-grid">
            {photos.map((photo, index) => (
              <figure className={photo.width / photo.height > 1.25 ? "photo is-landscape" : "photo"} key={photo.id}>
                <a
                  href={photo.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${copy.open}, ${dateFormatters[lang].format(new Date(photo.capturedAt))}`}
                >
                  <div className="photo-frame">
                    <Image
                      src={photo.src}
                      alt=""
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      loading={index < 3 ? "eager" : "lazy"}
                      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                </a>
                <figcaption className="caption">{dateFormatters[lang].format(new Date(photo.capturedAt))}</figcaption>
              </figure>
            ))}
          </div>
          <DisplayWord>
            <span id={`month-${month}`}>{monthFormatters[lang].format(new Date(`${month}-01T00:00:00Z`))}</span>
          </DisplayWord>
        </section>
      ))}

      <section className="surface-rust">
        <DisplayWord>{marks.house}</DisplayWord>
        <div className="band stack">
          <p className="intro">{copy.closing}</p>
          <p className="copy">
            <Link href={lang === "ko" ? "/?lang=ko" : "/"}>{lang === "ko" ? "홈으로" : "Back home"}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
