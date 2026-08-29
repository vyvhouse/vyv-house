import type { Resident } from "@/types/resident";
import { RemotePlate } from "./Brand";
import { residentCopyKo, siteCopy, type Language } from "@/lib/i18n";

export function Residents({ residents, lang }: { residents: Resident[]; lang: Language }) {
  const copy = siteCopy[lang].residents;

  return (
    <section id="residents" className="bone-band">
      <ul className="person-grid">
        {residents.map((resident) => {
          const role = lang === "ko" ? residentCopyKo[resident.id]?.role ?? resident.role ?? "거주자" : resident.role ?? "Resident";
          const description =
            lang === "ko" ? residentCopyKo[resident.id]?.description ?? resident.description : resident.description;
          const links = (
            <div className="person-links">
              <a href={resident.githubUrl} target="_blank" rel="noreferrer">
                GitHub
              </a>
              {resident.xUrl ? (
                <a href={resident.xUrl} target="_blank" rel="noreferrer">
                  @{resident.xHandle}
                </a>
              ) : null}
            </div>
          );

          return (
            <li key={resident.id} className="person-card">
              <RemotePlate src={resident.avatarUrl} alt="" caption={`${resident.name}. ${role}. ${description}`} />
              {links}
            </li>
          );
        })}
      </ul>
      <div className="marker">
        <h2 className="display-word">PEOPLE</h2>
      </div>
      <div className="intro">
        <p>{copy.body}</p>
      </div>
    </section>
  );
}
