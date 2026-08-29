import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SectionDivider, Wordmark } from "@/components/home/Brand";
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
          back: "홈으로 돌아가기",
          label: "ARCHIVE / VISUAL_RECORD",
          title: "하우스 앨범",
          intro: "함께 살고, 만들고, 나눈 시간들을 촬영일 순서대로 정밀하게 기록합니다.",
          count: `${albumPhotos.length}장의 사진 기록`,
          open: "크게 보기",
          closing: "집은 함께 만든 순간들로 기억됩니다.",
          closingLabel: "VYV HOUSE / SEOUL",
        }
      : {
          back: "RETURN HOME",
          label: "ARCHIVE / VISUAL_RECORD",
          title: "House album",
          intro: "A chronological blueprint of living, building, and sharing a room in Seoul.",
          count: `${albumPhotos.length} photographs archived`,
          open: "Open image",
          closing: "A house is remembered through the moments made together.",
          closingLabel: "VYV HOUSE / SEOUL",
        };

  return (
    <main className="hyper-page" lang={lang}>
      {/* Top Navigation */}
      <header className="hyper-nav">
        <div className="hyper-nav-inner">
          <Link href={lang === "ko" ? "/?lang=ko" : "/"} aria-label={copy.back}>
            <Wordmark />
          </Link>

          <Link
            className="flex items-center gap-2 font-mono text-xs text-[#9c9c9c] hover:text-[#f3f3f3] transition-colors uppercase"
            href={lang === "ko" ? "/?lang=ko" : "/"}
          >
            <ArrowLeft size={13} className="text-[#6f6759]" />
            <span>{copy.back}</span>
          </Link>

          <div className="hyper-lang-switcher" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
            <Link href="/album" className={lang === "en" ? "is-active" : undefined}>
              EN
            </Link>
            <Link href="/album?lang=ko" className={lang === "ko" ? "is-active" : undefined}>
              KO
            </Link>
          </div>
        </div>
      </header>

      {/* Album Hero Intro */}
      <section className="hyper-section">
        <div className="hyper-container">
          <div className="flex items-center justify-between font-mono text-xs text-[#6f6759] uppercase tracking-wider pb-4 mb-10 border-b border-[#212121]">
            <span>{copy.label}</span>
            <span>{copy.count}</span>
          </div>

          <h1 className="text-display-400 mb-6">{copy.title}</h1>
          <p className="text-subheading-400 max-w-2xl">{copy.intro}</p>
        </div>
      </section>

      <SectionDivider />

      {/* Archive Months Grid */}
      <div className="hyper-container py-16">
        {[...groups.entries()].map(([month, photos], groupIndex) => (
          <section className="mb-24" key={month} aria-labelledby={`month-${month}`}>
            <header className="flex items-baseline justify-between pb-4 mb-8 border-b border-[#212121]">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#6f6759]">
                  VOLUME_{String(groupIndex + 1).padStart(2, "0")}
                </span>
                <h2 id={`month-${month}`} className="text-heading-sm-400 text-[#f3f3f3]">
                  {monthFormatters[lang].format(new Date(`${month}-01T00:00:00Z`))}
                </h2>
              </div>
              <span className="font-mono text-xs text-[#9c9c9c]">
                {photos.length.toString().padStart(2, "0")} FRAMES
              </span>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#212121] border border-[#212121] rounded-[8px] overflow-hidden">
              {photos.map((photo, index) => (
                <figure
                  className="bg-[#101010] p-4 flex flex-col justify-between group hover:bg-[#141414] transition-colors"
                  key={photo.id}
                >
                  <a
                    href={photo.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${copy.open}, ${dateFormatters[lang].format(new Date(photo.capturedAt))}`}
                    className="relative block aspect-[4/3] overflow-hidden rounded-[4px] border border-[#212121] bg-[#080808]"
                  >
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover filter grayscale contrast-105 opacity-85 group-hover:opacity-100 group-hover:scale-103 transition-all duration-500"
                      loading={groupIndex === 0 && index < 6 ? "eager" : "lazy"}
                    />
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#101010]/80 border border-[#212121] flex items-center justify-center text-[#f3f3f3] opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight size={12} />
                    </div>
                  </a>

                  <figcaption className="pt-3 flex items-center justify-between font-mono text-[10px] text-[#6f6759]">
                    <span>{dateFormatters[lang].format(new Date(photo.capturedAt))}</span>
                    <span className="text-[#474747]">{photo.id.replace("img_", "FRM_")}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>

      <SectionDivider />

      {/* Album Closing Section */}
      <section className="hyper-section bg-[#080808] text-center">
        <div className="hyper-container max-w-xl mx-auto">
          <span className="font-mono text-xs text-[#6f6759] tracking-widest uppercase block mb-4">
            {copy.closingLabel}
          </span>
          <h2 className="text-heading-400 text-[#f3f3f3] mb-8">{copy.closing}</h2>
          <Link href={lang === "ko" ? "/?lang=ko" : "/"} className="hyper-btn-primary">
            <span>{copy.back}</span>
          </Link>
        </div>
      </section>

      <SectionDivider />

      {/* Minimal Footer */}
      <footer className="hyper-footer">
        <div className="hyper-footer-inner">
          <Wordmark />
          <p className="font-mono text-xs text-[#6f6759]">
            {lang === "ko" ? "만드는 사람들을 위한 살아 있는 시스템." : "A living system for people who build."}
          </p>
          <Link
            href={lang === "ko" ? "/?lang=ko" : "/"}
            className="font-mono text-xs text-[#9c9c9c] hover:text-[#f3f3f3] transition-colors"
          >
            {copy.back}
          </Link>
        </div>
      </footer>
    </main>
  );
}
