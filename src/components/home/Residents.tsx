import type { Resident } from "@/types/resident";
import { residentCopyKo, siteCopy, type Language } from "@/lib/i18n";

export function Residents({ residents, lang }: { residents: Resident[]; lang: Language }) {
  const copy = siteCopy[lang].residents;
  return (
    <section id="residents" aria-label={copy.headline}>
      <div className="section-marker">
        <h2 className="display-word">{lang === "ko" ? "RESIDENTS" : "RESIDENTS"}</h2>
        <span className="marker-note">
          {copy.headline} {residents.length} {copy.online} · Seoul, KR
        </span>
      </div>

      <div className="resident-sheet">
        {residents.map((resident) => {
          const role =
            lang === "ko"
              ? residentCopyKo[resident.id]?.role ?? resident.role ?? "거주자"
              : resident.role ?? "Resident";
          const description =
            lang === "ko"
              ? residentCopyKo[resident.id]?.description ?? resident.description
              : resident.description;
          return (
            <figure key={resident.id}>
              <div className="plate-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resident.avatarUrl} alt={resident.name} loading="lazy" />
              </div>
              <figcaption>
                <span className="resident-name">{resident.name}</span>
                {role}
                <p>{description}</p>
                <span className="resident-links">
                  <a href={resident.githubUrl} target="_blank" rel="noreferrer">
                    GitHub @{resident.githubId}
                  </a>
                  {resident.xUrl ? (
                    <a href={resident.xUrl} target="_blank" rel="noreferrer">
                      X @{resident.xHandle}
                    </a>
                  ) : null}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
