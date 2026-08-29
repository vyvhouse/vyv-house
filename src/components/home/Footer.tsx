import Image from "next/image";
import { ArrowUpRight, House, MapPin, Users } from "lucide-react";
import { Wordmark } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Contact({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].contact;

  return (
    <section id="contact" className="band">
      <div className="shell contact">
        <p className="meta">{copy.label}</p>
        <h2>{copy.headline}</h2>
        <p>{copy.body}</p>
        <a className="pill" href="mailto:hello@vyv.house">
          hello@vyv.house
          <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </a>
        <div className="contact-details meta">
          <span>
            <MapPin size={14} strokeWidth={1.5} className="icon-mark" aria-hidden="true" />
            {copy.location}
          </span>
          <span>
            <Users size={14} strokeWidth={1.5} className="icon-mark" aria-hidden="true" />
            {copy.listed}
          </span>
          <span>
            <House size={14} strokeWidth={1.5} className="icon-mark" aria-hidden="true" />
            {copy.visits}
          </span>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ lang }: { lang: Language }) {
  return (
    <footer className="site-footer">
      <div className="shell site-footer-shell">
        <div className="footer-brand">
          <Wordmark />
          <p className="meta">{siteCopy[lang].contact.footer}</p>
        </div>
        <div className="footer-partner">
          <span className="meta">Powered by</span>
          <Image src="/hashed-logo-transparent.png" alt="Hashed" width={1280} height={324} />
        </div>
        <div className="footer-links meta">
          <a className="footer-mail" href="mailto:hello@vyv.house">
            hello@vyv.house
          </a>
          <a href="https://github.com/vyvhouse/vyv-house" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
