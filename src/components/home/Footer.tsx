import { ArrowUpRight, House, Mail, MapPin, Users } from "lucide-react";
import { Wordmark } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function ContactAndFooter({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].contact;
  return (
    <>
      <section id="contact" className="contact-section">
        <div className="shell">
          <div className="contact-copy">
            <div className="contact-title">
              <span>{copy.label}</span>
              <h2>{copy.headline}</h2>
            </div>
            <p>{copy.body}</p>
          </div>
          <a href="mailto:hello@vyv.house" className="contact-mail">
            <span>hello@vyv.house</span>
            <ArrowUpRight size={24} strokeWidth={1.5} />
          </a>
          <div className="contact-details">
            <span><MapPin size={15} strokeWidth={1.5} /> {copy.location}</span>
            <span><Users size={15} strokeWidth={1.5} /> {copy.listed}</span>
            <span><House size={15} strokeWidth={1.5} /> {copy.visits}</span>
          </div>
        </div>
      </section>
      <footer className="system-footer">
        <div className="shell footer-shell">
          <div className="footer-brand">
            <Wordmark />
            <div className="footer-partner">
              <span>Powered by</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/hashed-logo-transparent.png" alt="Hashed" width="80" height="20" />
            </div>
          </div>
          <p className="footer-tagline">{copy.footer}</p>
          <div className="footer-links">
            <a href="https://github.com/vyvhouse/vyv-house" target="_blank" rel="noreferrer">GitHub</a>
            <a href="mailto:hello@vyv.house"><Mail size={14} strokeWidth={1.5} /> {siteCopy[lang].nav.contact}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
