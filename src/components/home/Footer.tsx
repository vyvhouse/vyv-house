import Image from "next/image";
import { Wordmark } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function ContactAndFooter({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].contact;
  return (
    <>
      <section id="contact" className="rust-panel contact-section">
        <div className="contact-copy">
          <span>{copy.label}</span>
          <h2>{copy.headline}</h2>
          <p>{copy.body}</p>
        </div>
        <a href="mailto:hello@vyv.house" className="contact-mail">
          hello@vyv.house
        </a>
        <div className="contact-details">
          <span>{copy.location}</span>
          <span>{copy.listed}</span>
          <span>{copy.visits}</span>
        </div>
      </section>
      <footer className="system-footer">
        <div className="footer-shell">
          <Wordmark />
          <div>
            <p className="footer-tagline">{copy.footer}</p>
            <div className="footer-partner" style={{ marginTop: 12 }}>
              <span>Powered by</span>
              <Image src="/hashed-logo-transparent.png" alt="Hashed" width={1280} height={324} />
            </div>
          </div>
          <div className="footer-links">
            <a href="https://github.com/vyvhouse/vyv-house" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="mailto:hello@vyv.house">{siteCopy[lang].nav.contact}</a>
            <a href={lang === "ko" ? "/album?lang=ko" : "/album"}>{lang === "ko" ? "앨범" : "Album"}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
