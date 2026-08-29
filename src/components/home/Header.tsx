import { Wordmark } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";
import Link from "next/link";

export function Header({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].nav;
  return (
    <header className="manna-nav">
      <Link href={lang === "ko" ? "/?lang=ko" : "/"} aria-label="VYV House home">
        <Wordmark />
      </Link>
      <nav className="manna-nav-links" aria-label={lang === "ko" ? "주요 메뉴" : "Main navigation"}>
        <a href="#about" className="manna-nav-link">{lang === "ko" ? "소개" : "About"}</a>
        <a href="#residents" className="manna-nav-link">{copy.residents}</a>
        <a href="#principles" className="manna-nav-link">{copy.protocol}</a>
        <a href="#events" className="manna-nav-link">{copy.events}</a>
        <a href="#log" className="manna-nav-link">{copy.guestbook}</a>
        <Link href={lang === "ko" ? "/album?lang=ko" : "/album"} className="manna-nav-link">{lang === "ko" ? "앨범" : "Album"}</Link>
        <a href="#contact" className="manna-nav-link">{copy.contact}</a>
      </nav>
      <div className="manna-lang-toggle" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
        <Link href="/" className={lang === "en" ? "active" : undefined} aria-current={lang === "en" ? "page" : undefined}>EN</Link>
        <span>/</span>
        <Link href="/?lang=ko" className={lang === "ko" ? "active" : undefined} aria-current={lang === "ko" ? "page" : undefined}>KO</Link>
      </div>
    </header>
  );
}
