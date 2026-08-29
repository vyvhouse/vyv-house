import Image from "next/image";
import { BookOpen, Compass, Cpu, Layers, Terminal } from "lucide-react";
import { siteCopy, type Language } from "@/lib/i18n";
import { SectionDivider, SectionLabel } from "./Brand";

export function Story({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].story;

  const services = [
    {
      index: "01",
      icon: <Layers className="w-8 h-8 stroke-[#6f6759]" strokeWidth={1.5} />,
      title: lang === "ko" ? "가까이 살아갑니다" : "PROXIMITY & CADENCE",
      body:
        lang === "ko"
          ? "같은 공간과 식탁을 나누며 서로의 작업이 자연스럽게 보이는 거리를 만듭니다. 억지스러운 네트워킹 대신 매일의 호흡에서 영감을 얻습니다."
          : "Share a home and a table, creating the kind of organic proximity where good work is easy to see and momentum travels sideways.",
    },
    {
      index: "02",
      icon: <Terminal className="w-8 h-8 stroke-[#6f6759]" strokeWidth={1.5} />,
      title: lang === "ko" ? "깊이 몰입합니다" : "DEEP RUNTIME FOCUS",
      body:
        lang === "ko"
          ? "충분히 조용한 시간과 바로 옆에서 얻는 실시간 피드백으로 프로젝트를 가장 빠른 속도로 현실로 구축합니다."
          : "Move projects forward with uninterrupted quiet to concentrate, high-bandwidth debate, and direct feedback right next to you.",
    },
    {
      index: "03",
      icon: <Cpu className="w-8 h-8 stroke-[#6f6759]" strokeWidth={1.5} />,
      title: lang === "ko" ? "맥락을 나눕니다" : "SHARED CONTEXT & DIFFS",
      body:
        lang === "ko"
          ? "논문, 프롬프트, 실패한 실험까지 투명하게 공유하여 개인보다 훨씬 더 똑똑하고 민첩한 환경을 만듭니다."
          : "Pass along discoveries, model workflows, and failed attempts, making the room compounded and smarter than any single individual.",
    },
    {
      index: "04",
      icon: <Compass className="w-8 h-8 stroke-[#6f6759]" strokeWidth={1.5} />,
      title: lang === "ko" ? "더 나은 유산을 남깁니다" : "LEAVE SOMETHING USEFUL",
      body:
        lang === "ko"
          ? "프로토타입, 새로운 오픈소스 도구, 깨끗한 주방, 또는 지속되는 동료애까지 공간에 가치를 더합니다."
          : "Every resident and guest brings ambitious work and leaves something useful behind — a prototype, a harness, or new clarity.",
    },
  ];

  return (
    <>
      {/* Services / Operating Method 2x2 Grid Section */}
      <section id="services" className="hyper-section">
        <div className="hyper-container">
          <SectionLabel index="01">SYSTEM_ARCHITECTURE / METHOD</SectionLabel>

          <div className="hyper-section-header flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-heading-lg-400">
                {lang === "ko" ? "하우스가 작동하는 방식" : "How the house operates"}
              </h2>
            </div>
            <p className="text-body-400 max-w-md">
              {copy.p1}
            </p>
          </div>

          {/* 2x2 Service Grid Frame */}
          <div className="hyper-service-grid border-r border-b border-[#212121]">
            {services.map((service) => (
              <div key={service.index} className="hyper-service-cell flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="text-[#6f6759]">{service.icon}</div>
                    <span className="font-mono text-xs text-[#9c9c9c]">{service.index}</span>
                  </div>
                  <h3 className="text-sm font-normal uppercase tracking-wider text-[#f3f3f3] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#9c9c9c] leading-relaxed">
                    {service.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Manifesto Text Block — Centered 600px Max-Width */}
      <section id="manifesto" className="hyper-section bg-[#080808]">
        <div className="hyper-container">
          <div className="max-w-[640px] mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-6 text-[#6f6759]">
              <BookOpen size={20} className="stroke-[#6f6759]" />
              <span className="font-mono text-xs text-[#6f6759] tracking-widest uppercase">MANIFESTO</span>
            </div>

            <h2 className="text-heading-sm-400 text-[#f3f3f3] mb-6">
              {lang === "ko"
                ? "“집은 좋은 작업을 더 쉽게 만들어야 합니다.”"
                : "“A house should make good work easier.”"}
            </h2>

            <p className="text-body-400 leading-relaxed mb-6">
              {copy.p2}
            </p>

            <p className="text-sm text-[#9c9c9c] leading-relaxed mb-10">
              {copy.signalBody}
            </p>

            <a href="#protocol" className="hyper-btn-ghost">
              <span>{lang === "ko" ? "원칙 읽기" : "READ PRINCIPLES"}</span>
            </a>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* House Photographic Atmosphere Band with Architectural 1px Hairline Frame */}
      <section className="hyper-section">
        <div className="hyper-container">
          <SectionLabel index="02">OBSERVATION_FRAME / RESIDENCY</SectionLabel>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#212121] border border-[#212121] rounded-[8px] overflow-hidden">
            <div className="relative aspect-[4/3] md:aspect-[3/4] bg-[#101010] group overflow-hidden">
              <Image
                src="/photos/house-table.webp"
                alt="Long table at VYV House"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-102 transition-all duration-500 filter grayscale contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] text-[#f3f3f3]">
                <span>FRAME_01 / GATHERING</span>
                <span className="text-[#6f6759]">SEOUL</span>
              </div>
            </div>

            <div className="relative aspect-[4/3] md:aspect-[3/4] bg-[#101010] group overflow-hidden">
              <Image
                src="/photos/house-desk.webp"
                alt="Workspace at VYV House"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-102 transition-all duration-500 filter grayscale contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] text-[#f3f3f3]">
                <span>FRAME_02 / RUNTIME</span>
                <span className="text-[#6f6759]">FOCUS</span>
              </div>
            </div>

            <div className="relative aspect-[4/3] md:aspect-[3/4] bg-[#101010] group overflow-hidden">
              <Image
                src="/photos/house-session.webp"
                alt="Builders collaborating at VYV House"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-102 transition-all duration-500 filter grayscale contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] text-[#f3f3f3]">
                <span>FRAME_03 / COLLAB</span>
                <span className="text-[#6f6759]">SESSION</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />
    </>
  );
}
