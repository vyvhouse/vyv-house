import type { GuestbookEntry } from "@/types/guestbook";
import { siteCopy, type Language } from "@/lib/i18n";

export function Guestbook({ entries, lang }: { entries: GuestbookEntry[]; lang: Language }) {
  const copy = siteCopy[lang].guestbook;
  return (
    <section id="guestbook" aria-label={copy.headline}>
      <div className="section-marker">
        <h2 className="display-word">GUESTBOOK</h2>
        <span className="marker-note">
          {copy.headline} {copy.body}
        </span>
      </div>

      <div className="guest-ledger">
        {entries.map((entry) => (
          <article key={entry.id}>
            <span className="caption">
              {entry.name}
              {entry.title ? ` — ${entry.title}` : null}
            </span>
            <p>{entry.note}</p>
            <span className="guest-links">
              {entry.githubUrl ? (
                <a href={entry.githubUrl} target="_blank" rel="noreferrer">
                  GitHub @{entry.githubHandle}
                </a>
              ) : null}
              {entry.xUrl ? (
                <a href={entry.xUrl} target="_blank" rel="noreferrer">
                  X @{entry.xHandle}
                </a>
              ) : null}
              {entry.instagramUrl ? (
                <a href={entry.instagramUrl} target="_blank" rel="noreferrer">
                  Instagram @{entry.instagramHandle}
                </a>
              ) : null}
              {entry.websiteUrl ? (
                <a href={entry.websiteUrl} target="_blank" rel="noreferrer">
                  {entry.websiteLabel ?? entry.websiteUrl}
                </a>
              ) : null}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
