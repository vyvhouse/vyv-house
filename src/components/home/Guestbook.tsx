import type { GuestbookEntry } from "@/types/guestbook";
import { Marker } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Guestbook({ entries, lang }: { entries: GuestbookEntry[]; lang: Language }) {
  const { guestbook, markers } = siteCopy[lang];

  return (
    <section id="guestbook" className="band" aria-labelledby="guestbook-marker">
      <p className="caption">{guestbook.label}</p>
      <ol className="log-grid log">
        {entries.map((entry) => (
          <li key={entry.id}>
            <blockquote lang={/[가-힣]/.test(entry.note) ? "ko" : undefined}>{entry.note}</blockquote>
            <div className="log-byline">
              {entry.avatarUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={entry.avatarUrl} alt="" width="44" height="44" loading="lazy" />
              ) : null}
              <span>
                <span>{entry.name}</span>
                <span>{entry.title ?? guestbook.guest}</span>
                {entry.githubUrl ? (
                  <a href={entry.githubUrl} target="_blank" rel="noreferrer">
                    @{entry.githubHandle}
                  </a>
                ) : null}
              </span>
            </div>
          </li>
        ))}
      </ol>
      <Marker id="guestbook-marker">{markers.guestbook}</Marker>
    </section>
  );
}
