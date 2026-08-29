import type { GuestbookEntry } from "@/types/guestbook";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Guestbook({ entries, lang }: { entries: GuestbookEntry[]; lang: Language }) {
  const copy = siteCopy[lang].guestbook;
  return (
    <section id="log" className="section">
      <div className="section-inner">
        <SectionLabel index="02">{lang === "ko" ? "방명록" : "Guestbook"}</SectionLabel>
        <div className="section-heading">
          <p className="section-kicker">{copy.kicker}</p>
          <h2>{lang === "en" ? "Notes left at the house." : "하우스에 남겨진 기록."}</h2>
          <p>{copy.body}</p>
        </div>
        <ol className="log-grid">
          {entries.map((entry, index) => (
            <li key={entry.id} className="log-entry">
              <div className="log-meta">
                <span>Entry {String(index + 1).padStart(2, "0")}</span>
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
              <blockquote className={/[가-힣]/.test(entry.note) ? "is-korean" : undefined} lang={/[가-힣]/.test(entry.note) ? "ko" : undefined}>
                “{entry.note}”
              </blockquote>
              <div className="log-foot">
                <div>
                  {entry.tags?.slice(0, 3).map((tag) => (
                    <span key={tag}>#{tag.replaceAll(" ", "-")}</span>
                  ))}
                </div>
                {entry.githubUrl ? (
                  <a href={entry.githubUrl} target="_blank" rel="noreferrer" aria-label={`${entry.name} on GitHub`}>
                    <ArrowUpRight size={16} />
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
