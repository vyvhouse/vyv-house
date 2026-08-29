import Image from "next/image";
import { siteCopy, type Language } from "@/lib/i18n";
import { SectionMarker } from "./Brand";

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero, proof } = siteCopy[lang];

  return (
    <section className="manna-section manna-section-bone" style={{ paddingTop: 0 }}>
      {/* Top 3-column contact sheet row with full height feel */}
      <div className="manna-image-row-3">
        <div className="manna-image-col">
          <div className="manna-image-frame" style={{ height: "clamp(420px, 68vh, 780px)" }}>
            <Image
              src="/photos/house-table.webp"
              alt="Long table at VYV House"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 33vw"
            />
          </div>
          <div style={{ padding: "0 20px" }}>
            <p className="manna-caption">
              {lang === "ko" ? "01 / 서울의 긴 식탁과 일상의 공간" : "01 / Long table, residency interior, Seoul"}
            </p>
          </div>
        </div>

        <div className="manna-image-col">
          <div className="manna-image-frame" style={{ height: "clamp(420px, 68vh, 780px)" }}>
            <Image
              src="/photos/house-session.webp"
              alt="Builders in session at VYV House"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 33vw"
            />
          </div>
          <div style={{ padding: "0 20px" }}>
            <p className="manna-caption">
              {lang === "ko" ? "02 / 프로젝트를 앞으로 움직이는 시간" : "02 / Session in progress, evening"}
            </p>
          </div>
        </div>

        <div className="manna-image-col">
          <div className="manna-image-frame" style={{ height: "clamp(420px, 68vh, 780px)" }}>
            <Image
              src="/photos/house-desk.webp"
              alt="Focused work corner at VYV House"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 33vw"
            />
          </div>
          <div style={{ padding: "0 20px" }}>
            <p className="manna-caption">
              {lang === "ko" ? "03 / 몰입과 실험의 작업실" : "03 / Workstation and quiet studio corner"}
            </p>
          </div>
        </div>
      </div>

      {/* Monumental Display Word Marker at viewport edge */}
      <div style={{ padding: "60px 20px 20px" }}>
        <SectionMarker>VYV HOUSE</SectionMarker>
      </div>

      {/* Editorial Whisper & Shout Layout */}
      <div
        style={{
          padding: "20px 20px 0",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "30px",
          alignItems: "start",
        }}
      >
        <div>
          <p className="manna-intro-paragraph">
            {lang === "ko"
              ? "가까이 살고, 깊이 몰입합니다. 서울에서 좋은 작업을 진심으로 대하는 사람들을 위한 빌더 레지던시."
              : "Live close. Build with focus. A hacker house and builder residency in Seoul for people who ship in good company."}
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <p style={{ fontSize: "16px", lineHeight: "1.5", maxWidth: "48ch" }}>
            {hero.body}
          </p>
          <div style={{ marginTop: "12px", display: "flex", flexWrap: "wrap", gap: "20px", fontSize: "14px" }}>
            <span><strong>{proof.format}:</strong> {proof.residency}</span>
            <span><strong>{proof.residents}:</strong> {residentCount} {proof.people}</span>
            <span><strong>{proof.location}:</strong> {proof.city}</span>
            <span><strong>{proof.status}:</strong> {proof.open}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
