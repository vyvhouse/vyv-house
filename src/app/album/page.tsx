import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/home/Brand";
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
  const groups = Map.groupBy(albumPhotos, (photo) => photo.capturedAt.slice(0, 7));
  const home = lang === "ko" ? "/?lang=ko" : "/";
  const nav = siteCopy[lang].nav;
  const copy =
    lang === "ko"
      ? {
          back: "홈으로",
          label: "VYV HOUSE / ARCHIVE",
          title: "하우스 앨범",
          intro: "함께 살고, 만들고, 나눈 시간들을 촬영일 순서로 기록합니다.",
          count: `${albumPhotos.length}장의 기록`,
          open: "크게 보기",
          closing: "집은 함께 만든 순간들로 기억됩니다.",
          closingLabel: "VYV HOUSE / SEOUL",
          images: "장",
        }
      : {
          back: "Back home",
          label: "VYV HOUSE / ARCHIVE",
          title: "House album",
          intro: "A chronological record of living, building, and sharing a house in Seoul.",
          count: `${albumPhotos.length} photographs`,
          open: "Open image",
          closing: "A house is remembered through the moments made together.",
          closingLabel: "VYV HOUSE / SEOUL",
          images: "IMAGES",
        };

  return (
    <main className="page" lang={lang}>
      <header className="site-nav">
        <div className="site-nav-shell shell">
          <Link href={home} aria-label={copy.back}>
            <Wordmark />
          </Link>
          <nav aria-label={lang === "ko" ? "주요 메뉴" : "Main navigation"}>
            <Link href={`${home}#residents`}>{nav.residents}</Link>
            <Link href={`${home}#protocol`}>{nav.protocol}</Link>
            <Link href={`${home}#events`}>{nav.events}</Link>
          </nav>
          <div className="nav-actions">
            <div className="lang-switch" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
              <Link href="/album" className={lang === "en" ? "is-active" : undefined}>
                EN
              </Link>
              <Link href="/album?lang=ko" className={lang === "ko" ? "is-active" : undefined}>
                KO
              </Link>
            </div>
            <Link className="ghost nav-cta" href={home}>
              <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
              {copy.back}
            </Link>
          </div>
        </div>
      </header>

      <section className="band" style={{ borderTop: 0 }}>
        <div className="shell album-intro">
          <div className="section-index meta">
            <span>{copy.label}</span>
            <span>{copy.count}</span>
          </div>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          {[...groups.entries()].map(([month, photos], groupIndex) => (
            <section className="album-month" key={month} aria-labelledby={`month-${month}`}>
              <header>
                <span className="meta">{String(groupIndex + 1).padStart(2, "0")}</span>
                <h2 id={`month-${month}`}>
                  {monthFormatters[lang].format(new Date(`${month}-01T00:00:00Z`))}
                </h2>
                <span className="meta">
                  {photos.length.toString().padStart(2, "0")} {copy.images}
                </span>
              </header>
              <div className="album-grid">
                {photos.map((photo, index) => (
                  <figure key={photo.id}>
                    <a
                      href={photo.src}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${copy.open}, ${dateFormatters[lang].format(new Date(photo.capturedAt))}`}
                    >
                      <Image
                        src={photo.src}
                        alt=""
                        width={photo.width}
                        height={photo.height}
                        sizes="(max-width: 760px) 45vw, (max-width: 1080px) 32vw, 280px"
                        loading={groupIndex === 0 && index < 4 ? "eager" : "lazy"}
                      />
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                    <figcaption className="meta">
                      <span>{dateFormatters[lang].format(new Date(photo.capturedAt))}</span>
                      <span>{photo.id.replace("img_", "FRAME ")}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="shell album-closing">
          <p className="meta">{copy.closingLabel}</p>
          <h2>{copy.closing}</h2>
          <Link className="ghost" href={home}>
            {copy.back}
          </Link>
        </div>
      </section>
    </main>
  );
}
