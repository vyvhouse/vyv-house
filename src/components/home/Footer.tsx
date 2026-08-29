import Image from "next/image";
import { Wordmark, DisplayWord } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function ContactAndFooter({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].contact;
  return (
    <>
      <section id="contact" className="contact-section rust-panel">
        <DisplayWord>CONTACT</DisplayWord>
        <div className="contact-shell" style={{ paddingInline: 20, paddingBottom: 60 }}>
          <div className="contact-copy">
            <div className="contact-title">
              <h2>{copy.headline}</h2>
            </div>
            <p>{copy.body}</p>
          </div>
          <a href="mailto:hello@vyv.house" className="contact-mail">
            <span>hello@vyv.house</span>
            <span aria-hidden="true">↗</span>
          </a>
          <div className="contact-details">
            <span>{copy.location}</span>
            <span>{copy.listed}</span>
            <span>{copy.visits}</span>
          </div>
        </div>
      </section>
      <footer className="system-footer">
        <div className="footer-shell">
          <Wordmark />
          <p className="footer-tagline">{copy.footer}</p>
          <div className="footer-links">
            <a href="https://github.com/vyvhouse/vyv-house" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="mailto:hello@vyv.house">{siteCopy[lang].nav.contact}</a>
          </div>
          <div className="footer-partner">
            <span>Powered by</span>
            <Image src="/hashed-logo-transparent.png" alt="Hashed" width={1280} height={324} />
          </div>
        </div>
      </footer>
    </>
  );
}
