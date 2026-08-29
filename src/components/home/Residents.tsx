import type { Resident } from "@/types/resident";
import { DisplayMarker, GitHubIcon, XIcon } from "./Brand";
import { residentCopyKo, siteCopy, type Language } from "@/lib/i18n";

export function Residents({ residents, lang }: { residents: Resident[]; lang: Language }) {
  const copy = siteCopy[lang].residents;
  return (
    <section id="residents" className="bone-panel residents-section">
      <DisplayMarker>{lang === "ko" ? "사람들" : "PEOPLE"}</DisplayMarker>
      <p className="intro-copy">{copy.body}</p>
      <p className="caption section-pad" style={{ marginTop: 20, marginBottom: 40 }}>
        {residents.length} {copy.online} — Seoul, KR
      </p>
      <ul className="resident-list">
        {residents.map((resident, index) => (
          <li key={resident.id} className="resident-row">
            <div className="resident-portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={resident.avatarUrl} alt="" width="320" height="320" loading="lazy" />
            </div>
            <span className="resident-index">{String(index + 1).padStart(2, "0")}</span>
            <div className="resident-person">
              <h3>{resident.name}</h3>
              <a href={resident.githubUrl} target="_blank" rel="noreferrer">
                @{resident.githubId}
              </a>
            </div>
            <div className="resident-role">
              {lang === "ko" ? residentCopyKo[resident.id]?.role ?? resident.role ?? "거주자" : resident.role ?? "Resident"}
            </div>
            <p className="resident-description">
              {lang === "ko" ? residentCopyKo[resident.id]?.description ?? resident.description : resident.description}
            </p>
            <div className="resident-stack" aria-label={copy.areas}>
              {resident.tags?.slice(0, 3).map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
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
      </ul>
    </section>
  );
}
