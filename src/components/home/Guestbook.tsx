import type { GuestbookEntry } from "@/types/guestbook";
import { GitHubIcon, SectionMarker, XIcon } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Guestbook({ entries, lang }: { entries: GuestbookEntry[]; lang: Language }) {
  const copy = siteCopy[lang].guestbook;

  return (
    <section id="log" className="manna-section manna-section-bone" style={{ borderTop: "1px solid var(--color-ink)" }}>
      <div style={{ padding: "0 20px 40px" }}>
        <SectionMarker>GUESTBOOK</SectionMarker>
        <p className="manna-caption" style={{ marginTop: "10px" }}>
          {lang === "ko" ? "하우스에 남겨진 기록 · 방문자들의 노트" : "NOTES LEFT AT THE HOUSE · APPEND-ONLY LOG"}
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

      {/* 3-Column Editorial Grid for Guestbook Notes */}
      <div
        style={{
          borderTop: "1px solid var(--color-ink)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "0",
        }}
      >
        {entries.map((entry, index) => (
          <div
            key={entry.id}
            style={{
              padding: "24px 20px",
              borderRight: "1px solid var(--color-ink)",
              borderBottom: "1px solid var(--color-ink)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "320px",
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  {entry.avatarUrl && (
                    <div className="manna-image-frame" style={{ width: "44px", height: "44px", flexShrink: 0 }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={entry.avatarUrl}
                        alt={entry.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div>
                    <h3 style={{ fontFamily: "var(--font-display-grotesk)", fontSize: "16px", fontWeight: 500 }}>
                      {entry.name}
                    </h3>
                    <span className="manna-caption" style={{ margin: 0 }}>
                      {entry.title ?? copy.guest}
                    </span>
                  </div>
                </div>
                <span className="manna-caption" style={{ margin: 0, fontWeight: 500 }}>
                  #{String(index + 1).padStart(3, "0")}
                </span>
              </div>

              <blockquote
                style={{
                  fontFamily: "var(--font-body-merlo)",
                  fontSize: "16px",
                  lineHeight: "1.5",
                  margin: "16px 0",
                  fontStyle: "normal",
                }}
              >
                “{entry.note}”
              </blockquote>
            </div>

            <div style={{ paddingTop: "12px", borderTop: "1px solid var(--color-ink)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {entry.tags?.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    style={{
                      border: "1px solid var(--color-ink)",
                      padding: "1px 5px",
                      fontSize: "11px",
                      fontFamily: "var(--font-body-merlo)",
                    }}
                  >
                    #{tag.replaceAll(" ", "-")}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                {entry.githubUrl && (
                  <a href={entry.githubUrl} target="_blank" rel="noreferrer" aria-label={`${entry.name} GitHub`}>
                    <GitHubIcon size={14} />
                  </a>
                )}
                {entry.xUrl && (
                  <a href={entry.xUrl} target="_blank" rel="noreferrer" aria-label={`${entry.name} X`}>
                    <XIcon size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
