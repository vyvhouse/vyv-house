import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteCopy, type Language } from "@/lib/i18n";
import { DotMatrixWorld } from "./DotMatrixWorld";
import { SectionDivider } from "./Brand";

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero, proof } = siteCopy[lang];

  return (
    <>
      <section className="hyper-hero">
        <div className="hyper-container">
          <div className="hyper-hero-inner">
            {/* Status pill badge with Pulse Green dot */}
            <div className="inline-flex mb-8">
              <div className="hyper-status-badge">
                <span className="pulse-green-dot" />
                <span>
                  {residentCount} {lang === "ko" ? "명의 빌더 입주 중 / 서울" : "BUILDERS ONLINE / SEOUL"}
                </span>
              </div>
            </div>

            {/* Signature Hyperstudio Headline: 63px Aeonik 400 with -0.69px letter-spacing */}
            <h1 className="text-display-400">
              {lang === "ko" ? (
                <>
                  가까이 살고, <br />
                  깊이 몰입합니다.
                </>
              ) : (
                <>
                  Live close. <br />
                  Build with focus.
                </>
              )}
            </h1>

            {/* Subheading in 21px Aeonik 400 Smoke */}
            <p className="text-subheading-400 max-w-xl mx-auto mt-6">
              {hero.body}
            </p>

            {/* CTAs: White filled pill (Primary) + Ghost outline button (Secondary) */}
            <div className="hyper-hero-actions">
              <a href="#contact" className="hyper-btn-primary">
                <span>{lang === "ko" ? "함께하기" : "START NOW"}</span>
                <ArrowUpRight size={15} />
              </a>

              <Link href={lang === "ko" ? "/album?lang=ko" : "/album"} className="hyper-btn-ghost">
                <span>{lang === "ko" ? "아카이브 보기" : "VIEW ARCHIVE"}</span>
              </Link>
            </div>
          </div>

          {/* Dot-Map World Graphic Hero Visual */}
          <div className="hyper-dotmap-container mt-12">
            <DotMatrixWorld />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 4-Column Proof Grid bounded by 1px hairline graphite */}
      <section className="w-full bg-[#101010]" aria-label="House summary">
        <div className="hyper-container">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#212121] border-x border-[#212121]">
            <div className="p-6 md:p-8 flex flex-col justify-between min-h-[110px]">
              <span className="font-mono text-[11px] text-[#9c9c9c] uppercase tracking-wider">
                01 / {proof.format}
              </span>
              <strong className="text-sm md:text-base font-normal text-[#f3f3f3] mt-2">
                {proof.residency}
              </strong>
            </div>

            <div className="p-6 md:p-8 flex flex-col justify-between min-h-[110px]">
              <span className="font-mono text-[11px] text-[#9c9c9c] uppercase tracking-wider">
                02 / {proof.residents}
              </span>
              <strong className="text-sm md:text-base font-normal text-[#f3f3f3] mt-2">
                {residentCount} {proof.people}
              </strong>
            </div>

            <div className="p-6 md:p-8 flex flex-col justify-between min-h-[110px]">
              <span className="font-mono text-[11px] text-[#9c9c9c] uppercase tracking-wider">
                03 / {proof.location}
              </span>
              <strong className="text-sm md:text-base font-normal text-[#f3f3f3] mt-2">
                {proof.city}
              </strong>
            </div>

            <div className="p-6 md:p-8 flex flex-col justify-between min-h-[110px]">
              <span className="font-mono text-[11px] text-[#9c9c9c] uppercase tracking-wider">
                04 / {proof.status}
              </span>
              <div className="flex items-center gap-2 mt-2">
                <span className="pulse-green-dot" />
                <strong className="text-sm md:text-base font-normal text-[#f3f3f3]">
                  {proof.open}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />
    </>
  );
}
