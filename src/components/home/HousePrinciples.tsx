import type { Language } from "@/lib/i18n";
import { SectionDivider, SectionLabel } from "./Brand";

const principles = [
  {
    text: "live close to the work",
    ko: "작업 가까이에서 살아갑니다",
    detail: "Physical proximity eliminates coordination overhead and builds natural momentum.",
    detailKo: "물리적 거리가 가까울수록 협업 비용이 사라지고 자연스러운 추진력이 생깁니다.",
  },
  {
    text: "ship more than you explain",
    ko: "설명보다 더 많이 세상에 내놓습니다",
    detail: "Working software and shipped artifacts convey intent clearer than slides or roadmaps.",
    detailKo: "작동하는 소프트웨어와 배포된 결과물이 어떤 기획서보다 명확하게 의도를 전달합니다.",
  },
  {
    text: "share context before you share opinions",
    ko: "의견보다 맥락을 먼저 나눕니다",
    detail: "Deep understanding comes from sharing raw logs, edge cases, and architectural constraints.",
    detailKo: "단순한 호불호보다 발생한 상황, 제약 조건, 기술적 맥락을 먼저 공유합니다.",
  },
  {
    text: "prototype in public, refine in private",
    ko: "공개적으로 실험하고, 조용히 다듬습니다",
    detail: "Iterate quickly with public feedback, then invest quiet hours into precision craftsmanship.",
    detailKo: "빠른 공개 피드백으로 방향을 잡고, 방해 없는 시간 동안 완성도를 높입니다.",
  },
  {
    text: "make the room smarter than the individual",
    ko: "개인보다 더 똑똑한 공간을 만듭니다",
    detail: "Collective intelligence compounds when lessons and tools are openly documented.",
    detailKo: "실패와 성공의 지식이 기록되고 공유될 때 공간 전체의 역량이 복리로 성장합니다.",
  },
] as const;

export function HousePrinciples({ lang }: { lang: Language }) {
  return (
    <>
      <section className="hyper-section bg-[#101010]" aria-label="VYV House principles">
        <div className="hyper-container">
          <SectionLabel index="03">CORE_DEFAULTS / SYSTEM_SPEC</SectionLabel>

          <div className="hyper-section-header">
            <h2 className="text-heading-lg-400">
              {lang === "ko" ? "하우스의 5가지 기본값" : "Five core defaults"}
            </h2>
            <p className="text-body-400 max-w-xl mt-4">
              {lang === "ko"
                ? "거창한 선언 대신, 함께 살며 일하는 빌더들이 신뢰를 지키는 명확한 기준입니다."
                : "Restrained, precise principles carved into the room's daily operating rhythm."}
            </p>
          </div>

          <div className="border-t border-[#212121]">
            <ol className="divide-y divide-[#212121]">
              {principles.map((principle, index) => (
                <li
                  key={principle.text}
                  className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline group hover:bg-[#141414] transition-colors -mx-4 px-4 rounded-[4px]"
                >
                  <div className="md:col-span-2 font-mono text-xs text-[#6f6759] flex items-center gap-2">
                    <span>INDEX_{String(index + 1).padStart(2, "0")}</span>
                  </div>

                  <div className="md:col-span-6">
                    <p className="text-heading-xs-400 md:text-subheading-400 text-[#f3f3f3] lowercase group-hover:text-white transition-colors">
                      {principle.text}
                    </p>
                    {lang === "ko" ? (
                      <p className="text-xs font-mono text-[#6f6759] mt-1.5">
                        {principle.ko}
                      </p>
                    ) : null}
                  </div>

                  <div className="md:col-span-4">
                    <p className="text-xs text-[#9c9c9c] leading-relaxed">
                      {lang === "ko" ? principle.detailKo : principle.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <SectionDivider />
    </>
  );
}
