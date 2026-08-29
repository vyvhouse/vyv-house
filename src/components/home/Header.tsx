import Link from "next/link";
import { siteCopy, type Language } from "@/lib/i18n";

export function Header({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].nav;
  const suffix = lang === "ko" ? "?lang=ko" : "";
  return (
    <header className="mono-nav">
      <a className="site-word" href="#top" aria-label="VYV House home">
        VYV HOUSE
      </a>
      <nav aria-label={lang === "ko" ? "주요 메뉴" : "Main navigation"}>
        <a href="#residents">{copy.residents}</a>
        <a href="#protocol">{copy.protocol}</a>
        <a href="#events">{copy.events}</a>
        <a href="#guestbook">{copy.guestbook}</a>
        <Link href={`/album${suffix}`}>{lang === "ko" ? "앨범" : "Album"}</Link>
        <a href="#contact">{copy.contact}</a>
      </nav>
      <div className="lang-links caption" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
        <Link href="/" aria-current={lang === "en" ? "page" : undefined}>EN</Link>
        {" / "}
        <Link href="/?lang=ko" aria-current={lang === "ko" ? "page" : undefined}>KO</Link>
      </div>
    </header>
  );
}
