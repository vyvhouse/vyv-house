import { ArrowUpRight, Calendar } from "lucide-react";
import type { CalendarEvent } from "@/types/event";
import { siteCopy, type Language } from "@/lib/i18n";

type Props = {
  events: CalendarEvent[];
  lang: Language;
  emptyState: "upcoming" | "past";
};

function eventUrl(url: string) {
  return url.startsWith("http") ? url : `https://luma.com/${url}`;
}

export function EventGallery({ events, lang, emptyState }: Props) {
  const copy = siteCopy[lang].events;
  const dateFormatter = new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-US", {
    timeZone: "Asia/Seoul",
    month: lang === "ko" ? "long" : "short",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  });

  if (events.length === 0) {
    return (
      <div className="border border-[#212121] rounded-[8px] p-12 text-center bg-[#080808] flex flex-col items-center justify-center min-h-[360px]">
        <div className="w-12 h-12 rounded-full border border-[#212121] flex items-center justify-center text-[#6f6759] mb-4">
          <Calendar size={20} className="stroke-[#6f6759]" />
        </div>
        <span className="font-mono text-xs text-[#6f6759] tracking-widest uppercase mb-2">
          QUEUE_000 / NULL_STATE
        </span>
        <h3 className="text-heading-xs-400 text-[#f3f3f3] mb-2">
          {emptyState === "upcoming"
            ? copy.emptyTitle
            : lang === "ko"
            ? "지난 이벤트가 없습니다"
            : "No past events yet"}
        </h3>
        <p className="text-xs text-[#9c9c9c] max-w-sm">
          {emptyState === "upcoming"
            ? copy.emptyBody
            : lang === "ko"
            ? "첫 이벤트가 끝나면 이곳에 자동으로 기록됩니다."
            : "Completed events will be archived here automatically."}
        </p>
      </div>
    );
  }

  return (
    <div className="hyper-event-grid">
      {events.map((event, index) => {
        const dateLabel = dateFormatter.format(new Date(event.startAt));
        const hosts = event.hosts.slice(0, 3).join(", ");

        return (
          <div
            key={event.id}
            className="hyper-event-card group flex flex-col justify-between"
          >
            <a
              href={eventUrl(event.url)}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col h-full"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#101010] border-b border-[#212121]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={event.coverUrl}
                  alt={event.name}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-102 transition-all duration-500 filter grayscale contrast-110"
                />
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#101010]/80 backdrop-blur-md border border-[#212121] flex items-center justify-center text-[#f3f3f3] group-hover:border-white transition-colors">
                  <ArrowUpRight size={13} />
                </div>
                <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-[4px] bg-[#101010]/80 border border-[#212121] font-mono text-[10px] text-[#6f6759]">
                  EVENT_{String(index + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="font-mono text-xs text-[#6f6759] uppercase tracking-wider mb-2">
                    {dateLabel}
                  </div>
                  <h3 className="text-base font-normal text-[#f3f3f3] tracking-tight group-hover:text-white transition-colors line-clamp-2">
                    {event.name}
                  </h3>
                </div>

                {hosts ? (
                  <div className="pt-4 mt-6 border-t border-[#212121] font-mono text-[11px] text-[#9c9c9c] flex items-center justify-between">
                    <span>{copy.hostedBy}</span>
                    <span className="text-[#f3f3f3] truncate max-w-[180px]">{hosts}</span>
                  </div>
                ) : null}
              </div>
            </a>
          </div>
        );
      })}
    </div>
  );
}
