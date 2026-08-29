import { SectionMarker } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Protocol({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].protocol;

  return (
    <section id="protocol" className="manna-section manna-section-bone" style={{ borderTop: "1px solid var(--color-ink)" }}>
      <div style={{ padding: "0 20px 40px" }}>
        <SectionMarker>HOW WE OPERATE</SectionMarker>
        <p className="manna-caption" style={{ marginTop: "10px" }}>
          {lang === "ko" ? "신뢰 높은 공간을 위한 작은 원칙과 일상의 리듬" : "DAILY RHYTHMS & OPERATING NORMS"}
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

      {/* Rhythms 4-column contact-sheet style row */}
      <div
        style={{
          borderTop: "1px solid var(--color-ink)",
          borderBottom: "1px solid var(--color-ink)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "0",
        }}
      >
        {copy.rhythms.map((rhythm, index) => (
          <div
            key={rhythm.command}
            style={{
              padding: "24px 20px",
              borderRight: "1px solid var(--color-ink)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "220px",
            }}
          >
            <div>
              <span className="manna-caption" style={{ margin: 0, fontWeight: 500 }}>
                0{index + 1} / {rhythm.command}
              </span>
              <h3 style={{ fontFamily: "var(--font-display-grotesk)", fontSize: "18px", fontWeight: 500, marginTop: "24px", letterSpacing: "-0.01em" }}>
                {rhythm.label}
              </h3>
            </div>
            <p style={{ fontSize: "14px", lineHeight: "1.5", color: "var(--color-ink)" }}>
              {rhythm.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
