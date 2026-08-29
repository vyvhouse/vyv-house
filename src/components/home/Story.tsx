import Image from "next/image";
import { siteCopy, type Language } from "@/lib/i18n";
import { SectionMarker } from "./Brand";

export function Story({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].story;

  return (
    <>
      {/* RUST SECTION PANEL: Full bleed #af6446 - Room transition / Monograph accent */}
      <section id="about" className="manna-section manna-section-rust">
        <div style={{ padding: "0 20px 40px" }}>
          <SectionMarker className="text-black">
            {lang === "ko" ? "ABOUT / 하우스 소개" : "ABOUT / THE HOUSE"}
          </SectionMarker>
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
            <h3 className="manna-display-subheading" style={{ fontWeight: 500, maxWidth: "24ch" }}>
              {copy.headline}
            </h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ fontSize: "16px", lineHeight: "1.5", maxWidth: "52ch" }}>
              {copy.p1}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.5", maxWidth: "52ch" }}>
              {copy.p2}
            </p>
          </div>
        </div>
      </section>

      {/* BONE SECTION: 2-Column Horizontal Contact Sheet + Editorial Whisper & Shout */}
      <section className="manna-section manna-section-bone">
        <div className="manna-image-row-2">
          <div className="manna-image-col">
            <div className="manna-image-frame" style={{ height: "clamp(380px, 60vh, 700px)" }}>
              <Image
                src="/photos/house-studio.webp"
                alt="Studio space at VYV House"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div style={{ padding: "0 20px" }}>
              <p className="manna-caption">
                {lang === "ko" ? "04 / 탐색과 실험이 누적되는 공간" : "04 / Studio perspective, natural light"}
              </p>
            </div>
          </div>

          <div className="manna-image-col">
            <div className="manna-image-frame" style={{ height: "clamp(380px, 60vh, 700px)" }}>
              <Image
                src="/photos/house-workstation.webp"
                alt="Hardware and software workstation at VYV House"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div style={{ padding: "0 20px" }}>
              <p className="manna-caption">
                {lang === "ko" ? "05 / 밤늦게까지 이어지는 빌더들의 모니터" : "05 / Workstation detail, late evening"}
              </p>
            </div>
          </div>
        </div>

        {/* Section title & Editorial spread */}
        <div style={{ padding: "60px 20px 20px" }}>
          <SectionMarker>
            {lang === "ko" ? "PHILOSOPHY" : "PHILOSOPHY"}
          </SectionMarker>
        </div>

        <div
          style={{
            padding: "20px 20px 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "30px",
          }}
        >
          <div>
            <p className="manna-intro-paragraph">
              {lang === "ko"
                ? "“집이자, 연구실이고, 늘 살아 있는 곳.”"
                : "“Part home, part lab, always alive.”"}
            </p>
          </div>
          <div>
            <p style={{ fontSize: "16px", lineHeight: "1.5", maxWidth: "48ch" }}>
              {copy.signalBody}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
