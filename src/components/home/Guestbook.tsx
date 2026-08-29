import { ArrowUpRight, PenTool } from "lucide-react";
import type { GuestbookEntry } from "@/types/guestbook";
import { SectionHead, SectionIndex } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Guestbook({ entries, lang }: { entries: GuestbookEntry[]; lang: Language }) {
  const copy = siteCopy[lang].guestbook;

  return (
    <section id="log" className="band">
      <div className="shell">
        <SectionIndex index="03">
          {lang === "ko"
            ? `방명록 / ${String(entries.length).padStart(2, "0")}개 기록`
            : `GUESTBOOK / ${String(entries.length).padStart(2, "0")} ENTRIES`}
        </SectionIndex>
        <SectionHead
          kicker={copy.kicker}
          title={lang === "ko" ? "하우스에 남겨진 기록." : "Notes left at the house."}
          lede={copy.body}
        />
        <ol className="frame log-frame">
          {entries.map((entry, index) => (
            <li className="log-entry" key={entry.id}>
              <span className="meta">
                {String(index + 1).padStart(3, "0")} / {copy.status}
              </span>
              <blockquote lang={/[가-힣]/.test(entry.note) ? "ko" : undefined}>{entry.note}</blockquote>
              <div className="log-author">
                {entry.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={entry.avatarUrl} alt="" width="36" height="36" loading="lazy" />
                ) : null}
                <div>
                  <strong>{entry.name}</strong>
                  <span className="meta">{entry.title ?? copy.guest}</span>
                </div>
                {entry.githubUrl ? (
                  <a
                    href={entry.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${entry.name} on GitHub`}
                  >
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </li>
          ))}
          <li className="join-cell">
            <PenTool size={32} strokeWidth={1.5} className="icon-mark" aria-hidden="true" />
            <div>
              <h3>{lang === "ko" ? "당신의 기록을 남겨 주세요" : "Add the next entry"}</h3>
              <p>
                {lang === "ko"
                  ? "하우스를 지나간 뒤 남기고 싶은 말이 있다면 보내 주세요."
                  : "Passed through the house? Send the note you want to leave behind."}
              </p>
            </div>
            <a className="ghost ghost-quiet" href="mailto:hello@vyv.house">
              {lang === "ko" ? "기록 보내기" : "Send a note"}
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </li>
        </ol>
      </div>
    </section>
  );
}
