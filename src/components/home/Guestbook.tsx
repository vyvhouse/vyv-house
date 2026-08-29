import type { GuestbookEntry } from "@/types/guestbook";
import { DisplayMarker } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Guestbook({ entries, lang }: { entries: GuestbookEntry[]; lang: Language }) {
  const copy = siteCopy[lang].guestbook;
  return (
    <section id="log" className="rust-panel log-section">
      <DisplayMarker>{lang === "ko" ? "기록" : "NOTES"}</DisplayMarker>
      <p className="intro-copy">{copy.body}</p>
      <ol className="log-grid" style={{ marginTop: 40 }}>
        {entries.map((entry, index) => (
          <li key={entry.id} className="log-entry">
            <div className="log-meta">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{copy.status}</span>
            </div>
            <div className="log-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {entry.avatarUrl ? <img src={entry.avatarUrl} alt="" width="48" height="48" loading="lazy" /> : null}
              <div>
                <strong>{entry.name}</strong>
                <span>{entry.title ?? copy.guest}</span>
              </div>
            </div>
            <blockquote
              className={/[가-힣]/.test(entry.note) ? "is-korean" : undefined}
              lang={/[가-힣]/.test(entry.note) ? "ko" : undefined}
            >
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              {entry.note}
              <span className="quote-mark" aria-hidden="true">
                ”
              </span>
            </blockquote>
            <div className="log-foot">
              <div>
                {entry.tags?.slice(0, 3).map((tag) => (
                  <span key={tag}>#{tag.replaceAll(" ", "-")}</span>
                ))}
              </div>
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
