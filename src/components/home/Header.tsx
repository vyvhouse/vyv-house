import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Header({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].nav;
  return (
    <header className="hyper-nav">
      <div className="hyper-nav-inner">
        <a href="#top" aria-label="VYV House home">
          <Wordmark />
        </a>

        <nav className="hyper-nav-links" aria-label={lang === "ko" ? "주요 메뉴" : "Main navigation"}>
          <a href="#residents">{copy.residents}</a>
          <a href="#manifesto">{lang === "ko" ? "매니페스토" : "MANIFESTO"}</a>
          <a href="#protocol">{copy.protocol}</a>
          <a href="#events">{copy.events}</a>
          <a href="#log">{copy.guestbook}</a>
          <Link href={lang === "ko" ? "/album?lang=ko" : "/album"}>{lang === "ko" ? "앨범" : "ALBUM"}</Link>
        </nav>

        <div className="hyper-nav-right">
          <div className="hyper-lang-switcher" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
            <Link href="/" className={lang === "en" ? "is-active" : undefined} aria-current={lang === "en" ? "page" : undefined}>
              EN
            </Link>
            <Link href="/?lang=ko" className={lang === "ko" ? "is-active" : undefined} aria-current={lang === "ko" ? "page" : undefined}>
              KO
            </Link>
          </div>

          <a href="#contact" className="hyper-btn-ghost !text-xs !py-2 !px-3.5 flex items-center gap-1.5">
            <span>{lang === "ko" ? "문의하기" : "LET'S CHAT"}</span>
            <ArrowUpRight size={13} className="text-[#6f6759]" />
          </a>
        </div>
      </div>
    </header>
  );
}
