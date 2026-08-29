import Image from "next/image";
import Link from "next/link";
import { Marker, Wordmark } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function ContactAndFooter({ lang }: { lang: Language }) {
  const { contact, markers, nav } = siteCopy[lang];
  const suffix = lang === "ko" ? "?lang=ko" : "";

  return (
    <>
      <section id="contact" className="band contact" aria-labelledby="contact-marker">
        <div className="frame contact-frame">
          <Image src="/album/img_6300.webp" alt={contact.caption} fill sizes="100vw" />
        </div>

        <Marker id="contact-marker">{markers.contact}</Marker>

        <p className="lede contact-mail">
          <a href="mailto:hello@vyv.house">hello@vyv.house</a>
        </p>

        <p className="note contact-body">{contact.body}</p>

        <div className="contact-details">
          <span>{contact.location}</span>
          <span>{contact.listed}</span>
          <span>{contact.visits}</span>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-shell">
          <div>
            <Wordmark />
            <p>{contact.footer}</p>
          </div>
          <div className="footer-partner">
            <span>{contact.partner}</span>
            <Image src="/hashed-logo-transparent.png" alt="Hashed" width={1280} height={324} />
          </div>
          <div className="footer-links">
            <a href="mailto:hello@vyv.house">hello@vyv.house</a>
            <a href="https://github.com/vyvhouse/vyv-house" target="_blank" rel="noreferrer">GitHub</a>
            <Link href={`/album${suffix}`}>{nav.album}</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
