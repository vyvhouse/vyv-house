import type { Resident } from "@/types/resident";
import { Marker } from "./Brand";
import { residentCopyKo, siteCopy, type Language } from "@/lib/i18n";

export function Residents({ residents, lang }: { residents: Resident[]; lang: Language }) {
  const copy = siteCopy[lang].residents;
  const markers = siteCopy[lang].markers;

  return (
    <section id="residents" className="band" aria-labelledby="residents-marker">
      <p className="index-line">
        <span>{copy.label}</span>
        <span>{residents.length} {copy.online}</span>
      </p>

      <div className="grid-frames grid-4">
        {residents.map((resident) => {
          const role = lang === "ko"
            ? residentCopyKo[resident.id]?.role ?? resident.role ?? "거주자"
            : resident.role ?? "Resident";
          const description = lang === "ko"
            ? residentCopyKo[resident.id]?.description ?? resident.description
            : resident.description;

          return (
            <figure className="resident" key={resident.id}>
              <div className="frame">
                {/* Avatars are served straight from GitHub; no local asset to optimise. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resident.avatarUrl} alt={resident.name} width="460" height="460" loading="lazy" />
              </div>
              <figcaption>
                <span className="resident-name">{resident.name}</span>
                <span>{role}</span>
                <span>{description}</span>
                <span className="resident-links">
                  <a href={resident.githubUrl} target="_blank" rel="noreferrer">
                    {copy.github} / @{resident.githubId}
                  </a>
                  {resident.xUrl ? (
                    <a href={resident.xUrl} target="_blank" rel="noreferrer">
                      {copy.x} / @{resident.xHandle}
                    </a>
                  ) : null}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <Marker id="residents-marker">{markers.residents}</Marker>
    </section>
  );
}
