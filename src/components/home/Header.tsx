import { Wordmark } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";
import Link from "next/link";

export function Header({ lang, album }: { lang: Language; album?: boolean }) {
  const copy = siteCopy[lang].nav;
  const home = lang === "ko" ? "/?lang=ko" : "/";
  const albumHref = lang === "ko" ? "/album?lang=ko" : "/album";

  return (
    <header className="masthead">
      <Link href={album ? home : "#top"} aria-label="VYV House home">
        <Wordmark />
      </Link>
      <div className="masthead-links">
        {album ? (
          <nav className="nav-links" aria-label={lang === "ko" ? "주요 메뉴" : "Main navigation"}>
            <Link href={home}>{copy.home}</Link>
          </nav>
        ) : (
          <nav className="nav-links" aria-label={lang === "ko" ? "주요 메뉴" : "Main navigation"}>
            <a href="#residents">{copy.residents}</a>
            <a href="#log">{copy.guestbook}</a>
            <a href="#events">{copy.events}</a>
            <Link href={albumHref}>{copy.meet}</Link>
          </nav>
        )}
        <div className="masthead-lang" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
          <Link
            href={album ? "/album" : "/"}
            className={lang === "en" ? "is-active" : undefined}
            aria-current={lang === "en" ? "page" : undefined}
          >
            EN
          </Link>
          <Link
            href={album ? "/album?lang=ko" : "/?lang=ko"}
            className={lang === "ko" ? "is-active" : undefined}
            aria-current={lang === "ko" ? "page" : undefined}
          >
            KO
          </Link>
        </div>
      </div>
    </header>
  );
}
