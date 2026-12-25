import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AlbumArchive } from "@/components/album/AlbumArchive";
import { Wordmark } from "@/components/home/Brand";
import { albumPhotos } from "@/data/album";
import type { Language } from "@/lib/i18n";

export const metadata = {
  title: "House album — VYV House",
  description: "A chronological record of life and work at VYV House in Seoul.",
};

export default async function AlbumPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "ko" ? "ko" : "en";
  const copy = lang === "ko"
    ? { back: "홈으로", label: "VYV HOUSE / ARCHIVE", title: "하우스 앨범", intro: "함께 살고, 만들고, 나눈 시간들을 촬영일 순서로 기록합니다.", count: `${albumPhotos.length}장의 기록`, closing: "집은 함께 만든 순간들로 기억됩니다.", closingLabel: "VYV HOUSE / SEOUL" }
    : { back: "Back home", label: "VYV HOUSE / ARCHIVE", title: "House album", intro: "A chronological record of living, building, and sharing a house in Seoul.", count: `${albumPhotos.length} photographs`, closing: "A house is remembered through the moments made together.", closingLabel: "VYV HOUSE / SEOUL" };

  return (
    <main className="album-page" lang={lang}>
      <header className="album-nav">
        <Link href={lang === "ko" ? "/?lang=ko" : "/"} aria-label={copy.back}><Wordmark /></Link>
        <Link className="album-back" href={lang === "ko" ? "/?lang=ko" : "/"}><ArrowLeft size={13} /> {copy.back}</Link>
        <div className="language-switcher" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
          <Link href="/album" className={lang === "en" ? "is-active" : undefined}>EN</Link>
          <Link href="/album?lang=ko" className={lang === "ko" ? "is-active" : undefined}>KO</Link>
        </div>
      </header>

      <section className="album-intro">
        <div>
          <span>{copy.label}</span>
          <span>{copy.count}</span>
        </div>
        <h1>{copy.title}</h1>
        <p>{copy.intro}</p>
      </section>

      <Suspense fallback={<AlbumArchive photos={albumPhotos} lang={lang} loading />}>
        <AlbumArchive photos={albumPhotos} lang={lang} />
      </Suspense>

      <section className="album-closing">
        <div>
          <span>{copy.closingLabel}</span>
          <h2>{copy.closing}</h2>
          <Link href={lang === "ko" ? "/?lang=ko" : "/"}>{copy.back} <ArrowRight size={15} /></Link>
        </div>
      </section>
    </main>
  );
}
