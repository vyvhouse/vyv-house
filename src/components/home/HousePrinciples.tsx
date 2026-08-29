import type { Language } from "@/lib/i18n";
import { SectionMarker } from "./Brand";

const principles = [
  {
    number: "01",
    en: "live close to the work",
    ko: "작업 가까이에서 살아갑니다",
    detailEn: "Proximity creates natural momentum without forced networking.",
    detailKo: "억지스러운 네트워킹 없이 일상 속에서 추진력을 얻습니다.",
  },
  {
    number: "02",
    en: "ship more than you explain",
    ko: "설명보다 더 많이 세상에 내놓습니다",
    detailEn: "Working prototypes and live code carry more truth than slides.",
    detailKo: "슬라이드나 말보다 작동하는 프로토타입과 코드가 더 많은 진실을 담습니다.",
  },
  {
    number: "03",
    en: "share context before you share opinions",
    ko: "의견보다 맥락을 먼저 나눕니다",
    detailEn: "Pass along discoveries, constraints, and failures openly.",
    detailKo: "발견한 것, 마주한 제약과 실패까지 가감 없이 공유합니다.",
  },
  {
    number: "04",
    en: "prototype in public, refine in private",
    ko: "공개적으로 실험하고, 조용히 다듬습니다",
    detailEn: "Test hypotheses quickly in the open, then craft the details.",
    detailKo: "가설을 빠르게 바깥에 검증하고, 깊은 집중으로 디테일을 완성합니다.",
  },
  {
    number: "05",
    en: "make the room smarter than the individual",
    ko: "개인보다 더 똑똑한 공간을 만듭니다",
    detailEn: "Collective context elevates everyone building inside the house.",
    detailKo: "모두의 맥락이 축적되어 방 전체의 지성을 높입니다.",
  },
] as const;

export function HousePrinciples({ lang }: { lang: Language }) {
  return (
    <section id="principles" className="manna-section manna-section-rust">
      <div style={{ padding: "0 20px 40px" }}>
        <SectionMarker>PROTOCOL</SectionMarker>
        <p className="manna-caption" style={{ marginTop: "10px" }}>
          {lang === "ko" ? "05가지 기본 원칙 · 생활과 작업의 약속" : "05 DEFAULTS · RULES OF THE HOUSE"}
        </p>
      </div>

      <div style={{ borderTop: "1px solid var(--color-ink)" }}>
        {principles.map((principle) => (
          <div
            key={principle.number}
            style={{
              padding: "24px 20px",
              borderBottom: "1px solid var(--color-ink)",
              display: "grid",
              gridTemplateColumns: "60px 1.2fr 1fr",
              gap: "20px",
              alignItems: "baseline",
            }}
          >
            <span style={{ fontFamily: "var(--font-display-grotesk)", fontSize: "18px", fontWeight: 500 }}>
              {principle.number}
            </span>
            <div>
              <h3 style={{ fontFamily: "var(--font-display-grotesk)", fontSize: "clamp(20px, 3vw, 24px)", fontWeight: 500, letterSpacing: "-0.02em" }}>
                {lang === "ko" ? principle.ko : principle.en}
              </h3>
            </div>
            <div>
              <p style={{ fontSize: "14px", lineHeight: "1.5" }}>
                {lang === "ko" ? principle.detailKo : principle.detailEn}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
