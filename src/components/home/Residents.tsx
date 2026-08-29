import type { Resident } from "@/types/resident";
import { residentCopyKo, siteCopy, type Language } from "@/lib/i18n";
import { DisplayWord } from "./Photo";

export function Residents({ residents, lang }: { residents: Resident[]; lang: Language }) {
  const copy = siteCopy[lang].residents;
  const marks = siteCopy[lang].marks;

  return (
    <>
    <section id="residents" className="surface-bone">
      <ul className="resident-sheet">
        {residents.map((resident) => {
          const role = lang === "ko" ? residentCopyKo[resident.id]?.role ?? resident.role ?? "거주자" : resident.role ?? "Resident";
          const description =
            lang === "ko" ? residentCopyKo[resident.id]?.description ?? resident.description : resident.description;

          return (
            <li key={resident.id} className="resident-cell">
              <figure className="photo">
                <div className="photo-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={resident.avatarUrl} alt="" width="400" height="400" loading="lazy" />
                </div>
                <figcaption className="caption">
                  {resident.name}, {role}. {description}{" "}
                  <a href={resident.githubUrl} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  {resident.xUrl ? (
                    <a href={resident.xUrl} target="_blank" rel="noreferrer">
                      {resident.xHandle ? `@${resident.xHandle}` : "X"}
                    </a>
                  ) : null}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
    <section className="surface-bone" aria-label={marks.people}>
      <DisplayWord>{marks.people}</DisplayWord>
      <div className="band">
        <p className="intro">{copy.body}</p>
      </div>
    </section>
    </>
  );
}
