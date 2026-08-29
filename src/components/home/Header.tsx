import { Wordmark } from "./Brand";
import type { Language } from "@/lib/i18n";
import Link from "next/link";

export function Header({ lang }: { lang: Language }) {
  return (
    <header className="site-header">
      <a href="#top" aria-label="VYV House home">
        <Wordmark />
      </a>
      <div className="lang-switch" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
        <Link href="/" aria-current={lang === "en" ? "page" : undefined}>
          EN
        </Link>
        <span aria-hidden="true">·</span>
        <Link href="/?lang=ko" aria-current={lang === "ko" ? "page" : undefined}>
          KO
        </Link>
      </div>
    </header>
  );
}
