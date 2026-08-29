import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { SectionDivider, SectionLabel, Wordmark } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function ContactAndFooter({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].contact;

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="hyper-section bg-[#080808]">
        <div className="hyper-container">
          <SectionLabel index="08">NEW_SESSION / CONNECT</SectionLabel>

          <div className="max-w-3xl">
            <h2 className="text-display-400 mb-6">
              {lang === "ko" ? "여기서 시작하세요." : "Build from here."}
            </h2>

            <p className="text-subheading-400 mb-10 max-w-xl">
              {copy.body}
            </p>

            {/* High-contrast action pill */}
            <div className="flex flex-wrap items-center gap-4 mb-16">
              <a
                href="mailto:hello@vyv.house"
                className="hyper-btn-primary !text-base !py-3.5 !px-8"
              >
                <span>LET&apos;S CHAT — HELLO@VYV.HOUSE</span>
                <ArrowUpRight size={18} />
              </a>
            </div>

            {/* 3 Meta notes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-[#212121]">
              <div className="flex items-center gap-2.5 font-mono text-xs text-[#9c9c9c]">
                <MapPin size={14} className="text-[#6f6759]" />
                <span>{copy.location}</span>
              </div>
              <div className="flex items-center gap-2.5 font-mono text-xs text-[#9c9c9c]">
                <span className="w-1.5 h-1.5 bg-[#6f6759]" />
                <span>{copy.listed}</span>
              </div>
              <div className="flex items-center gap-2.5 font-mono text-xs text-[#9c9c9c]">
                <span className="pulse-green-dot" />
                <span>{copy.visits}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Footer Bottom Bar — Reduced to skeleton, 1px graphite top border */}
      <footer className="hyper-footer">
        <div className="hyper-footer-inner">
          <div className="flex items-center gap-6">
            <Wordmark />
            <div className="h-4 w-px bg-[#212121]" />
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-[#6f6759] uppercase tracking-wider">
                SUPPORTED BY
              </span>
              <Image
                src="/hashed-logo-transparent.png"
                alt="Hashed"
                width={72}
                height={18}
                className="opacity-70 filter brightness-150 grayscale hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

          <p className="font-mono text-xs text-[#6f6759]">
            {copy.footer}
          </p>

          <div className="flex items-center gap-6 font-mono text-xs text-[#9c9c9c]">
            <a
              href="https://github.com/vyvhouse/vyv-house"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              GITHUB
            </a>
            <a
              href="mailto:hello@vyv.house"
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Mail size={12} className="text-[#6f6759]" />
              <span>HELLO@VYV.HOUSE</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
