import Image from "next/image";
import Link from "next/link";
import { Wordmark, SectionMarker } from "@/components/home/Brand";
import { albumPhotos } from "@/data/album";
import type { Language } from "@/lib/i18n";

export const metadata = {
  title: "House Album — VYV House",
  description: "A chronological architecture monograph and photographic record of VYV House in Seoul.",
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
  const copy = lang === "ko"
    ? { back: "홈으로", label: "VYV HOUSE / ARCHIVE", title: "ALBUM", intro: "함께 살고, 만들고, 나눈 시간들을 촬영일 순서로 기록한 건축 모노그래프 아카이브입니다.", count: `${albumPhotos.length}장의 사진 기록`, closing: "집은 함께 만든 순간들로 기억됩니다.", closingLabel: "VYV HOUSE / SEOUL" }
    : { back: "Index", label: "VYV HOUSE / ARCHIVE", title: "ALBUM", intro: "A chronological photographic record and architecture monograph of living and building in Seoul.", count: `${albumPhotos.length} PHOTOGRAPHS`, closing: "A house is remembered through the moments made together.", closingLabel: "VYV HOUSE / SEOUL" };

  return (
    <div lang={lang} style={{ minHeight: "100vh", backgroundColor: "var(--color-bone)", color: "var(--color-ink)" }}>
      {/* Navigation Header */}
      <header className="manna-nav">
        <Link href={lang === "ko" ? "/?lang=ko" : "/"} aria-label={copy.back}>
          <Wordmark />
        </Link>
        <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          <Link href={lang === "ko" ? "/?lang=ko" : "/"} className="manna-nav-link">
            ← {copy.back}
          </Link>
        </div>
        <div className="manna-lang-toggle" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
          <Link href="/album" className={lang === "en" ? "active" : undefined} aria-current={lang === "en" ? "page" : undefined}>EN</Link>
          <span>/</span>
          <Link href="/album?lang=ko" className={lang === "ko" ? "active" : undefined} aria-current={lang === "ko" ? "page" : undefined}>KO</Link>
        </div>
      </header>

      {/* Album Hero Section — Bone Canvas */}
      <section className="manna-section manna-section-bone" style={{ paddingBottom: "40px" }}>
        <div style={{ padding: "0 20px 40px" }}>
          <SectionMarker>{copy.title}</SectionMarker>
          <p className="manna-caption" style={{ marginTop: "10px" }}>
            {copy.label} · {copy.count}
          </p>
        </div>

        <div
          style={{
            padding: "0 20px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          <p className="manna-intro-paragraph">
            {lang === "ko"
              ? "빛과 사람, 작업이 머문 자리."
              : "Moments of light, space, and focus."}
          </p>
          <p style={{ fontSize: "16px", lineHeight: "1.5", maxWidth: "48ch" }}>
            {copy.intro}
          </p>
        </div>
      </section>

      {/* Archive Groups — Contact Sheet Rows by Month */}
      <div style={{ borderTop: "1px solid var(--color-ink)" }}>
        {[...groups.entries()].map(([month, photos], groupIndex) => {
          const isEvenGroup = groupIndex % 2 === 1;
          const monthName = monthFormatters[lang].format(new Date(`${month}-01T00:00:00Z`));

          return (
            <section
              key={month}
              className={`manna-section ${isEvenGroup ? "manna-section-rust" : "manna-section-bone"}`}
              style={{ borderBottom: "1px solid var(--color-ink)", paddingTop: "40px", paddingBottom: "60px" }}
            >
              <div
                style={{
                  padding: "0 20px 30px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <div>
                  <h2 style={{ fontFamily: "var(--font-display-grotesk)", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 500, letterSpacing: "-0.02em" }}>
                    {monthName}
                  </h2>
                </div>
                <span className="manna-caption" style={{ margin: 0, fontWeight: 500 }}>
                  {photos.length} {lang === "ko" ? "장의 사진" : "PLATES"}
                </span>
              </div>

              {/* Horizontal Contact Sheet Grid */}
              <div
                style={{
                  borderTop: "1px solid var(--color-ink)",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                  gap: "0",
                }}
              >
                {photos.map((photo, index) => (
                  <div
                    key={photo.id}
                    style={{
                      borderRight: "1px solid var(--color-ink)",
                      borderBottom: "1px solid var(--color-ink)",
                      display: "flex",
                      flexDirection: "column",
                      backgroundColor: isEvenGroup ? "var(--color-rust)" : "var(--color-bone)",
                    }}
                  >
                    <a
                      href={photo.src}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: "block", textDecoration: "none" }}
                    >
                      <div
                        className="manna-image-frame"
                        style={{
                          height: "340px",
                          border: "none",
                          borderBottom: "1px solid var(--color-ink)",
                          backgroundColor: isEvenGroup ? "var(--color-rust)" : "var(--color-bone)",
                        }}
                      >
                        <Image
                          src={photo.src}
                          alt=""
                          fill
                          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                          loading={groupIndex === 0 && index < 3 ? "eager" : "lazy"}
                        />
                      </div>
                      <div style={{ padding: "12px 16px" }}>
                        <p className="manna-caption" style={{ margin: 0, display: "flex", justifyContent: "space-between" }}>
                          <span>{dateFormatters[lang].format(new Date(photo.capturedAt))}</span>
                          <span>{photo.id.replace("img_", "PLATE ")}</span>
                        </p>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Album Closing Section — Rust Panel */}
      <section className="manna-section manna-section-rust" style={{ padding: "80px 20px" }}>
        <div style={{ maxWidth: "800px" }}>
          <span className="manna-caption" style={{ display: "block", marginBottom: "16px" }}>
            {copy.closingLabel}
          </span>
          <p className="manna-intro-paragraph" style={{ marginBottom: "30px" }}>
            {copy.closing}
          </p>
          <Link
            href={lang === "ko" ? "/?lang=ko" : "/"}
            style={{
              fontFamily: "var(--font-display-grotesk)",
              fontSize: "18px",
              fontWeight: 500,
              display: "inline-block",
            }}
          >
            ← {copy.back}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="manna-footer">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" }}>
          <Wordmark />
          <p style={{ fontSize: "14px" }}>
            {lang === "ko" ? "만드는 사람들을 위한 살아 있는 시스템." : "A living system for people who build."}
          </p>
          <Link href={lang === "ko" ? "/?lang=ko" : "/"}>Top ↑</Link>
        </div>
      </footer>
    </div>
  );
}
