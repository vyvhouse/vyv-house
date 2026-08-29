import { Check, Code2, Flame, Moon, Users2, Zap } from "lucide-react";
import { SectionDivider, SectionLabel } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Protocol({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].protocol;

  const rhythmIcons = [
    <Moon key="moon" className="w-6 h-6 stroke-[#6f6759]" strokeWidth={1.5} />,
    <Zap key="zap" className="w-6 h-6 stroke-[#6f6759]" strokeWidth={1.5} />,
    <Flame key="flame" className="w-6 h-6 stroke-[#6f6759]" strokeWidth={1.5} />,
    <Users2 key="users" className="w-6 h-6 stroke-[#6f6759]" strokeWidth={1.5} />,
  ];

  return (
    <>
      <section id="protocol" className="hyper-section">
        <div className="hyper-container">
          <SectionLabel index="04">RUNTIME / HOUSE_PROTOCOL</SectionLabel>

          <div className="hyper-section-header flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-heading-lg-400">
                {lang === "ko" ? (
                  <>
                    신뢰 높은 공간을 위한 <br />
                    작은 원칙.
                  </>
                ) : (
                  <>
                    Small rules for a <br />
                    high-trust room.
                  </>
                )}
              </h2>
            </div>
            <p className="text-body-400 max-w-md">{copy.body}</p>
          </div>

          {/* 4 Protocol Rules in 2x2 Grid with hairline graphite borders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#212121] border border-[#212121] rounded-[8px] overflow-hidden mb-16">
            {copy.rules.map(([number, title, description]) => (
              <div key={number} className="p-8 md:p-10 bg-[#101010] flex flex-col justify-between min-h-[220px] hover:bg-[#141414] transition-colors">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-[#6f6759]">RULE_{number}</span>
                  <div className="w-6 h-6 rounded-full border border-[#212121] flex items-center justify-center text-[#6f6759]">
                    <Check size={13} />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-normal uppercase tracking-wider text-[#f3f3f3] mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-[#9c9c9c] leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Rhythms Wireframe Terminal Box */}
          <div className="border border-[#212121] rounded-[8px] overflow-hidden bg-[#080808]">
            <div className="px-6 py-4 border-b border-[#212121] flex items-center justify-between text-xs font-mono text-[#9c9c9c]">
              <div className="flex items-center gap-2 text-[#6f6759]">
                <Code2 size={14} className="stroke-[#6f6759]" />
                <span>RHYTHM_SCHEDULER / house-rhythms.sh</span>
              </div>
              <span className="text-[10px] text-[#474747] uppercase tracking-widest">CRON_ENABLED</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#212121]">
              {copy.rhythms.map((rhythm, idx) => (
                <div key={rhythm.command} className="p-6 md:p-8 flex flex-col justify-between min-h-[240px] hover:bg-[#101010] transition-colors">
                  <div>
                    <div className="mb-6">{rhythmIcons[idx % rhythmIcons.length]}</div>
                    <code className="block font-mono text-xs text-[#f3f3f3] bg-[#141414] px-2.5 py-1.5 rounded-[4px] border border-[#212121] mb-4 w-fit">
                      $ {rhythm.command}
                    </code>
                    <h4 className="text-sm font-normal text-[#f3f3f3] uppercase tracking-wider mb-2">
                      {rhythm.label}
                    </h4>
                  </div>
                  <p className="text-xs text-[#9c9c9c] leading-relaxed">
                    {rhythm.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />
    </>
  );
}
