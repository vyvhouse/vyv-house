import type { GuestbookEntry } from "@/types/guestbook";
import { siteCopy, type Language } from "@/lib/i18n";

export function Guestbook({ entries, lang }: { entries: GuestbookEntry[]; lang: Language }) {
  const copy = siteCopy[lang].guestbook;

  return (
    <section id="log" className="rust-band">
      <div className="marker">
        <h2 className="display-word">NOTES</h2>
      </div>
      <ol className="note-grid">
        {entries.map((entry) => (
          <li key={entry.id} className="note-card">
            <strong>{entry.name}</strong>
            <p lang={/[가-힣]/.test(entry.note) ? "ko" : undefined}>
              “{entry.note}”
            </p>
            <div className="note-meta">
              <span>{entry.title ?? copy.guest}</span>
              {entry.githubUrl ? (
                <a href={entry.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
