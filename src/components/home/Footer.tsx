import Image from "next/image";
import { siteCopy, type Language } from "@/lib/i18n";

export function ContactAndFooter({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].contact;

  return (
    <>
      <section id="contact" className="rust-band">
        <div className="marker">
          <h2 className="display-word">HELLO</h2>
        </div>
        <div className="intro">
          <p>{copy.headline}</p>
          <p>{copy.body}</p>
          <div className="quiet-links">
            <a href="mailto:hello@vyv.house">hello@vyv.house</a>
            <a href="https://github.com/vyvhouse/vyv-house" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="footer-meta">
          <span>{copy.location}</span>
          <span>{copy.listed}</span>
          <span>{copy.visits}</span>
        </div>
        <div className="footer-partner">
          <span>Powered by</span>
          <Image src="/hashed-logo-transparent.png" alt="Hashed" width={1280} height={324} />
        </div>
        <p className="footer-copy">{copy.footer}</p>
      </footer>
    </>
  );
}
