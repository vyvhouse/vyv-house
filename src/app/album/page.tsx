import Image from "next/image";
import Link from "next/link";
import { Marker, Wordmark } from "@/components/home/Brand";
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
  const copy = siteCopy[lang].album;
  const groups = Map.groupBy(albumPhotos, (photo) => photo.capturedAt.slice(0, 7));
  const home = lang === "ko" ? "/?lang=ko" : "/";

  return (
    <main className="page" lang={lang}>
      <header className="masthead">
        <Link href={home} aria-label={copy.back}>
          <Wordmark />
        </Link>
        <nav aria-label={lang === "ko" ? "주요 메뉴" : "Main navigation"}>
          <Link href={home}>{copy.back}</Link>
        </nav>
        <div className="masthead-lang" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
          <Link href="/album" aria-current={lang === "en" ? "page" : undefined}>EN</Link>
          <Link href="/album?lang=ko" aria-current={lang === "ko" ? "page" : undefined}>KO</Link>
        </div>
      </header>

      <section className="band hero album-intro">
        <p className="index-line">
          <span>{copy.label}</span>
          <span>{copy.count(albumPhotos.length)}</span>
        </p>
        <p className="lede">{copy.intro}</p>
        <Marker level={1}>{copy.title}</Marker>
      </section>

      {[...groups.entries()].map(([month, photos], groupIndex) => (
        <section className="band album-month" key={month} aria-labelledby={`month-${month}`}>
          <header>
            <h2 id={`month-${month}`}>{monthFormatters[lang].format(new Date(`${month}-01T00:00:00Z`))}</h2>
            <span>{photos.length} {copy.images}</span>
          </header>
          <div className="grid-frames grid-3">
            {photos.map((photo, index) => (
              <figure className="album-figure" key={photo.id}>
                <a
                  className="frame"
                  href={photo.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${copy.open}, ${dateFormatters[lang].format(new Date(photo.capturedAt))}`}
                >
                  {/* Rendered at its intrinsic ratio — the archive is uncropped. */}
                  <Image
                    src={photo.src}
                    alt=""
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 700px) 50vw, 33vw"
                    loading={groupIndex === 0 && index < 3 ? "eager" : "lazy"}
                  />
                </a>
                <figcaption>
                  <span>{dateFormatters[lang].format(new Date(photo.capturedAt))}</span>
                  <span>{photo.id.replace("img_", "Frame ")}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}

      <section className="band band-rust" aria-label={copy.closing}>
        <Marker className="panel-quote">{copy.closing}</Marker>
        <p className="note panel-note">
          <Link href={home}>{copy.back}</Link>
        </p>
      </section>
    </main>
  );
}
