import type { GuestbookEntry } from "@/types/guestbook";
import { siteCopy, type Language } from "@/lib/i18n";
import { DisplayWord } from "./Photo";

export function Guestbook({ entries, lang }: { entries: GuestbookEntry[]; lang: Language }) {
  const copy = siteCopy[lang].guestbook;
  const marks = siteCopy[lang].marks;

  return (
    <section id="log" className="surface-rust">
      <DisplayWord>{marks.notes}</DisplayWord>
      <div className="band">
        <p className="intro">{copy.body}</p>
      </div>
      <ol className="note-list band">
        {entries.map((entry) => (
          <li key={entry.id}>
            <p className="intro" lang={/[가-힣]/.test(entry.note) ? "ko" : undefined}>
              {entry.note} {entry.name}
              {entry.githubUrl ? (
                <>
                  {" "}
                  <a href={entry.githubUrl} target="_blank" rel="noreferrer">
                    {entry.githubHandle ?? "GitHub"}
                  </a>
                </>
              ) : null}
              {entry.xUrl ? (
                <>
                  {" "}
                  <a href={entry.xUrl} target="_blank" rel="noreferrer">
                    {entry.xHandle ? `@${entry.xHandle}` : "X"}
                  </a>
                </>
              ) : null}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
