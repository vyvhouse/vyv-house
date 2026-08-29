import Image from "next/image";
import { siteCopy, type Language } from "@/lib/i18n";
import { DisplayWord } from "./Photo";

export function ContactAndFooter({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].contact;
  const marks = siteCopy[lang].marks;

  return (
    <footer id="contact" className="surface-rust">
      <DisplayWord>{marks.hello}</DisplayWord>
      <div className="footer-band stack">
        <p className="copy">{copy.body}</p>
        <p className="copy">
          <a href="mailto:hello@vyv.house">hello@vyv.house</a>
        </p>
        <div className="footer-meta">
          <span>{copy.location}</span>
          <span>{copy.listed}</span>
          <span>{copy.visits}</span>
          <a href="https://github.com/vyvhouse/vyv-house" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <div className="footer-partner">
          <span>Powered by</span>
          <Image src="/hashed-logo-transparent.png" alt="Hashed" width={1280} height={324} />
        </div>
        <p className="copy">{copy.footer}</p>
      </div>
    </footer>
  );
}
