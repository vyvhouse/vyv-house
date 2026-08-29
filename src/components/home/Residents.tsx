import { ArrowUpRight, Compass } from "lucide-react";
import type { Resident } from "@/types/resident";
import { GitHubIcon, SectionHead, SectionIndex, XIcon } from "./Brand";
import { residentCopyKo, siteCopy, type Language } from "@/lib/i18n";

export function Residents({ residents, lang }: { residents: Resident[]; lang: Language }) {
  const copy = siteCopy[lang].residents;

  return (
    <section id="residents" className="band">
      <div className="shell">
        <SectionIndex index="02">
          {lang === "ko"
            ? `거주자 / ${String(residents.length).padStart(2, "0")}명`
            : `RESIDENTS / ${String(residents.length).padStart(2, "0")} ACTIVE`}
        </SectionIndex>
        <SectionHead
          kicker={copy.kicker}
          title={lang === "ko" ? "이 집에서 만드는 사람들." : "People building from the house."}
          lede={copy.body}
        />
        <ul className="frame residents-frame">
          {residents.map((resident, index) => (
            <li className="resident" key={resident.id}>
              <div className="resident-head">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resident.avatarUrl} alt="" width="48" height="48" loading="lazy" />
                <div>
                  <h3>{resident.name}</h3>
                  <span className="meta">
                    {String(index + 1).padStart(2, "0")} / @{resident.githubId}
                  </span>
                </div>
              </div>
              <p className="resident-role">
                {lang === "ko"
                  ? residentCopyKo[resident.id]?.role ?? resident.role ?? "거주자"
                  : resident.role ?? "Resident"}
              </p>
              <p className="resident-bio">
                {lang === "ko"
                  ? residentCopyKo[resident.id]?.description ?? resident.description
                  : resident.description}
              </p>
              {resident.tags?.length ? (
                <div className="resident-tags" aria-label={copy.areas}>
                  {resident.tags.slice(0, 3).map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
              <div className="resident-links">
                <a href={resident.githubUrl} target="_blank" rel="noreferrer">
                  <GitHubIcon /> GitHub
                </a>
                {resident.xUrl ? (
                  <a href={resident.xUrl} target="_blank" rel="noreferrer">
                    <XIcon /> @{resident.xHandle}
                  </a>
                ) : null}
              </div>
            </li>
          ))}
          <li className="join-cell">
            <Compass size={32} strokeWidth={1.5} className="icon-mark" aria-hidden="true" />
            <div>
              <h3>{lang === "ko" ? "다음 자리를 찾고 있어요" : "One more seat at the table"}</h3>
              <p>
                {lang === "ko"
                  ? "움직이고 싶은 프로젝트가 있다면 맥락을 담아 연락해 주세요."
                  : "Bring a project you want to move forward and tell us the context."}
              </p>
            </div>
            <a className="ghost ghost-quiet" href="#contact">
              {lang === "ko" ? "지원하기" : "Apply"}
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
