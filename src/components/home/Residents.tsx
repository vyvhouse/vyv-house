import type { Resident } from "@/types/resident";
import { GitHubIcon, SectionMarker, XIcon } from "./Brand";
import { residentCopyKo, siteCopy, type Language } from "@/lib/i18n";

export function Residents({ residents, lang }: { residents: Resident[]; lang: Language }) {
  const copy = siteCopy[lang].residents;

  return (
    <section id="residents" className="manna-section manna-section-bone" style={{ borderTop: "1px solid var(--color-ink)" }}>
      <div style={{ padding: "0 20px 40px" }}>
        <SectionMarker>RESIDENTS</SectionMarker>
        <p className="manna-caption" style={{ marginTop: "10px" }}>
          {residents.length} {lang === "ko" ? "명의 거주자 · 서울 레지던시" : "RESIDENTS IN PROCESS · SEOUL"}
        </p>
      </div>

      <div
        style={{
          padding: "0 20px 60px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        <p className="manna-intro-paragraph">
          {copy.headline}
        </p>
        <p style={{ fontSize: "16px", lineHeight: "1.5", maxWidth: "48ch" }}>
          {copy.body}
        </p>
      </div>

      {/* Grid of Residents: Contact sheet style with hairline rules, 0px radius */}
      <div
        style={{
          borderTop: "1px solid var(--color-ink)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "0",
        }}
      >
        {residents.map((resident, index) => {
          const role = lang === "ko" ? residentCopyKo[resident.id]?.role ?? resident.role ?? "거주자" : resident.role ?? "Resident";
          const desc = lang === "ko" ? residentCopyKo[resident.id]?.description ?? resident.description : resident.description;

          return (
            <div
              key={resident.id}
              style={{
                padding: "24px 20px",
                borderRight: "1px solid var(--color-ink)",
                borderBottom: "1px solid var(--color-ink)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "360px",
                backgroundColor: "var(--color-bone)",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
                  <div className="manna-image-frame" style={{ width: "72px", height: "72px", flexShrink: 0 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={resident.avatarUrl}
                      alt={resident.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      loading="lazy"
                    />
                  </div>
                  <span className="manna-caption" style={{ margin: 0, fontWeight: 500 }}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 style={{ fontFamily: "var(--font-display-grotesk)", fontSize: "20px", fontWeight: 500, letterSpacing: "-0.02em" }}>
                  {resident.name}
                </h3>
                <p className="manna-caption" style={{ marginTop: "4px", marginBottom: "16px" }}>
                  {role}
                </p>

                <p style={{ fontSize: "14px", lineHeight: "1.5", color: "var(--color-ink)", marginBottom: "20px" }}>
                  {desc}
                </p>
              </div>

              <div>
                {resident.tags && resident.tags.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
                    {resident.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          border: "1px solid var(--color-ink)",
                          padding: "2px 6px",
                          fontSize: "12px",
                          fontFamily: "var(--font-body-merlo)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div style={{ display: "flex", gap: "16px", fontSize: "14px", paddingTop: "12px", borderTop: "1px solid var(--color-ink)" }}>
                  <a
                    href={resident.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
                  >
                    <GitHubIcon size={14} /> GitHub
                  </a>
                  {resident.xUrl && (
                    <a
                      href={resident.xUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
                    >
                      <XIcon size={12} /> @{resident.xHandle}
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
