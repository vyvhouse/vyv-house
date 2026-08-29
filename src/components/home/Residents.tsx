import type { Resident } from "@/types/resident";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon, SectionDivider, SectionLabel, XIcon } from "./Brand";
import { residentCopyKo, siteCopy, type Language } from "@/lib/i18n";

export function Residents({ residents, lang }: { residents: Resident[]; lang: Language }) {
  const copy = siteCopy[lang].residents;

  return (
    <>
      <section id="residents" className="hyper-section">
        <div className="hyper-container">
          <SectionLabel index="05">REGISTRY / /var/house/residents</SectionLabel>

          <div className="hyper-section-header flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="pulse-green-dot" />
                <span className="font-mono text-xs text-[#9c9c9c] tracking-widest uppercase">
                  {residents.length} {copy.online}
                </span>
              </div>
              <h2 className="text-heading-lg-400">
                {lang === "en" ? (
                  <>
                    People building <br />
                    from the house.
                  </>
                ) : (
                  <>
                    이 집에서 <br />
                    만드는 사람들.
                  </>
                )}
              </h2>
            </div>
            <p className="text-body-400 max-w-md">{copy.body}</p>
          </div>

          {/* Hyperstudio Wireframe Grid of Residents */}
          <div className="hyper-resident-grid">
            {residents.map((resident, index) => {
              const roleText =
                lang === "ko"
                  ? residentCopyKo[resident.id]?.role ?? resident.role ?? "거주자"
                  : resident.role ?? "Builder Resident";
              const descText =
                lang === "ko"
                  ? residentCopyKo[resident.id]?.description ?? resident.description
                  : resident.description;

              return (
                <div key={resident.id} className="hyper-resident-card">
                  <div>
                    {/* Header meta */}
                    <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#212121]">
                      <span className="font-mono text-[11px] text-[#6f6759]">
                        RESIDENT_{String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[10px] text-[#9c9c9c] uppercase tracking-wider">
                        STATUS: ACTIVE
                      </span>
                    </div>

                    {/* Person Header */}
                    <div className="flex items-center gap-4 mb-5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={resident.avatarUrl}
                        alt={resident.name}
                        width="52"
                        height="52"
                        loading="lazy"
                        className="w-13 h-13 rounded-full border border-[#212121] filter grayscale contrast-105 object-cover"
                      />
                      <div>
                        <h3 className="text-base font-normal text-[#f3f3f3] tracking-tight">
                          {resident.name}
                        </h3>
                        <p className="font-mono text-xs text-[#6f6759] uppercase tracking-wider mt-0.5">
                          {roleText}
                        </p>
                      </div>
                    </div>

                    {/* Bio Description */}
                    <p className="text-xs text-[#9c9c9c] leading-relaxed mb-6">
                      {descText}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5" aria-label={copy.areas}>
                      {resident.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-[4px] bg-[#1a1a1a] border border-[#212121] text-[10px] font-mono text-[#9c9c9c] uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Outlined Action Links */}
                    <div className="pt-4 border-t border-[#212121] flex items-center gap-3">
                      <a
                        href={resident.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#f3f3f3] hover:text-[#98ff38] transition-colors"
                      >
                        <GitHubIcon size={12} />
                        <span>@{resident.githubId}</span>
                        <ArrowUpRight size={11} className="text-[#6f6759]" />
                      </a>

                      {resident.xUrl ? (
                        <a
                          href={resident.xUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9c9c9c] hover:text-[#f3f3f3] transition-colors ml-auto"
                        >
                          <XIcon size={11} />
                          <span>@{resident.xHandle}</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider />
    </>
  );
}
