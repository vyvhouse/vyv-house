import Link from "next/link";
import { siteCopy, type Language } from "@/lib/i18n";

export function ContactAndFooter({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].contact;
  const nav = siteCopy[lang].nav;
  return (
    <>
      <section id="contact" className="rust-panel" aria-label={copy.headline}>
        <div className="panel-columns">
          <h2 className="subheading">{copy.headline}</h2>
          <p>
            {copy.body} <a href="mailto:hello@vyv.house">hello@vyv.house</a>
          </p>
          <p>
            {copy.location}. {copy.listed}. {copy.visits}.
          </p>
        </div>
      </section>

      <footer className="footer-band">
        <div>
          <span className="caption">VYV HOUSE</span>
          <p>{copy.footer}</p>
        </div>
        <div>
          <span className="caption">{lang === "ko" ? "연락" : "Contact"}</span>
          <div className="footer-links">
            <a href="mailto:hello@vyv.house">hello@vyv.house</a>
            <a href="https://github.com/vyvhouse/vyv-house" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <Link href={lang === "ko" ? "/album?lang=ko" : "/album"}>
              {lang === "ko" ? "하우스 앨범" : "House album"}
            </Link>
          </div>
        </div>
        <div>
          <span className="caption">{lang === "ko" ? "크레딧" : "Credits"}</span>
          <p>
            Powered by Hashed · Seoul, KR · {nav.contact}: hello@vyv.house
          </p>
        </div>
      </footer>
    </>
  );
}
