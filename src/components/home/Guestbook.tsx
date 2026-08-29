import type { GuestbookEntry } from "@/types/guestbook";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon, SectionDivider, SectionLabel, XIcon } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Guestbook({ entries, lang }: { entries: GuestbookEntry[]; lang: Language }) {
  const copy = siteCopy[lang].guestbook;

  return (
    <>
      <section id="log" className="hyper-section bg-[#080808]">
        <div className="hyper-container">
          <SectionLabel index="06">MEMORY_BUFFER / ~/house.log</SectionLabel>

          <div className="hyper-section-header flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-heading-lg-400">
                {lang === "en" ? (
                  <>
                    Notes left <br />
                    at the house.
                  </>
                ) : (
                  <>
                    하우스에 <br />
                    남겨진 기록.
                  </>
                )}
              </h2>
            </div>
            <p className="text-body-400 max-w-md">{copy.body}</p>
          </div>

          {/* Hyperstudio Guestbook 3-Column Hairline Grid */}
          <div className="hyper-guestbook-grid">
            {entries.map((entry, index) => (
              <div key={entry.id} className="hyper-guestbook-cell">
                <div>
                  {/* Top metadata */}
                  <div className="flex items-center justify-between pb-3 mb-5 border-b border-[#212121]">
                    <span className="font-mono text-[11px] text-[#6f6759]">
                      LOG_ENTRY #{String(index + 1).padStart(3, "0")}
                    </span>
                    <span className="font-mono text-[10px] text-[#474747] uppercase tracking-wider">
                      {copy.status}
                    </span>
                  </div>

                  {/* Author Header */}
                  <div className="flex items-center gap-3.5 mb-6">
                    {entry.avatarUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={entry.avatarUrl}
                        alt={entry.name}
                        width="40"
                        height="40"
                        loading="lazy"
                        className="w-10 h-10 rounded-full border border-[#212121] filter grayscale object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full border border-[#212121] bg-[#141414] flex items-center justify-center text-xs font-mono text-[#6f6759]">
                        {entry.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h3 className="text-sm font-normal text-[#f3f3f3] tracking-tight">
                        {entry.name}
                      </h3>
                      <p className="font-mono text-[11px] text-[#6f6759] uppercase tracking-wider mt-0.5">
                        {entry.title ?? copy.guest}
                      </p>
                    </div>
                  </div>

                  {/* Note Body Quote in Aeonik 400 with quiet restraint */}
                  <blockquote className="text-sm text-[#c1c1c1] leading-relaxed font-normal mb-6 pl-3 border-l border-[#212121]">
                    “{entry.note}”
                  </blockquote>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {entry.tags?.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono text-[#6f6759]"
                      >
                        #{tag.replaceAll(" ", "-")}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="pt-3 border-t border-[#212121] flex items-center justify-between">
                    {entry.githubUrl ? (
                      <a
                        href={entry.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9c9c9c] hover:text-[#f3f3f3] transition-colors"
                      >
                        <GitHubIcon size={12} />
                        <span>@{entry.githubHandle}</span>
                        <ArrowUpRight size={11} className="text-[#6f6759]" />
                      </a>
                    ) : <span />}

                    {entry.xUrl ? (
                      <a
                        href={entry.xUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-[#6f6759] hover:text-[#f3f3f3] transition-colors"
                      >
                        <XIcon size={11} />
                        <span>@{entry.xHandle}</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />
    </>
  );
}
