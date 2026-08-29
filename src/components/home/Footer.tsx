import Image from "next/image";
import { Wordmark } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";
import { SectionMarker } from "./Brand";

export function ContactAndFooter({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].contact;

  return (
    <>
      {/* Rust Section Panel for Contact — Monograph Chapter transition */}
      <section id="contact" className="manna-section manna-section-rust" style={{ borderTop: "1px solid var(--color-ink)" }}>
        <div style={{ padding: "0 20px 40px" }}>
          <SectionMarker className="text-black">CONTACT</SectionMarker>
        </div>

        <div
          style={{
            padding: "0 20px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "40px",
            alignItems: "start",
          }}
        >
          <div>
            <p className="manna-intro-paragraph" style={{ marginBottom: "20px" }}>
              {copy.headline}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.5", maxWidth: "46ch" }}>
              {copy.body}
            </p>
          </div>

          <div>
            <div style={{ marginBottom: "30px" }}>
              <span className="manna-caption" style={{ display: "block", marginBottom: "8px" }}>
                {lang === "ko" ? "이메일 문의" : "DIRECT EMAIL"}
              </span>
              <a
                href="mailto:hello@vyv.house"
                style={{
                  fontFamily: "var(--font-display-grotesk)",
                  fontSize: "clamp(24px, 4vw, 36px)",
                  fontWeight: 500,
                  letterSpacing: "-0.02em",
                  color: "var(--color-ink)",
                  display: "inline-block",
                }}
              >
                hello@vyv.house
              </a>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px", borderTop: "1px solid var(--color-ink)", paddingTop: "20px" }}>
              <p>— {copy.location}</p>
              <p>— {copy.listed}</p>
              <p>— {copy.visits}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Band — Bone Canvas with 20px padding and plain text links */}
      <footer className="manna-footer">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <Wordmark />
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" }}>
              <span>Powered by</span>
              <Image
                src="/hashed-logo-transparent.png"
                alt="Hashed"
                width={70}
                height={18}
                style={{ height: "14px", width: "auto" }}
              />
            </div>
          </div>

          <p style={{ fontSize: "14px", color: "var(--color-ink)" }}>
            {copy.footer}
          </p>

          <div style={{ display: "flex", gap: "20px", fontSize: "14px" }}>
            <a href="https://github.com/vyvhouse/vyv-house" target="_blank" rel="noreferrer">GitHub</a>
            <a href="mailto:hello@vyv.house">Email</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
