import { ArrowUpRight, CalendarDays } from "lucide-react";
import type { CalendarEvent } from "@/types/event";
import { SectionHead, SectionIndex } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

type Props = {
  events: CalendarEvent[];
  lang: Language;
  mode: "upcoming" | "past";
};

function eventUrl(url: string) {
  return url.startsWith("http") ? url : `https://luma.com/${url}`;
}

export function Events({ events, lang, mode }: Props) {
  const copy = siteCopy[lang].events;
  const isUpcoming = mode === "upcoming";
  const dateFormatter = new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-US", {
    timeZone: "Asia/Seoul",
    month: lang === "ko" ? "long" : "short",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <section id="events" className="band">
      <div className="shell">
        <SectionIndex index="05">
          {lang === "ko"
            ? `이벤트 / ${String(events.length).padStart(2, "0")}건`
            : `EVENTS / ${String(events.length).padStart(2, "0")} LOGGED`}
        </SectionIndex>
        <SectionHead
          kicker={copy.label}
          title={`${isUpcoming ? copy.next : copy.done} ${isUpcoming ? copy.nextHighlight : copy.doneHighlight}`}
          lede={isUpcoming ? copy.upcomingBody : copy.pastBody}
        />
        {events.length === 0 ? (
          <div className="event-empty">
            <CalendarDays size={32} strokeWidth={1.5} className="icon-mark" aria-hidden="true" />
            <h3>
              {isUpcoming ? copy.emptyTitle : lang === "ko" ? "지난 이벤트가 없습니다" : "No past events yet"}
            </h3>
            <p>
              {isUpcoming
                ? copy.emptyBody
                : lang === "ko"
                  ? "첫 이벤트가 끝나면 이곳에 자동으로 기록됩니다."
                  : "Completed events will be archived here automatically."}
            </p>
          </div>
        ) : (
          <ol className="frame event-frame">
            {events.map((event, index) => {
              const hosts = event.hosts.slice(0, 2).join(", ");
              return (
                <li key={event.id}>
                  <a className="event-card" href={eventUrl(event.url)} target="_blank" rel="noreferrer">
                    <header>
                      <span className="meta">EVENT {String(index + 1).padStart(2, "0")}</span>
                      <ArrowUpRight size={16} strokeWidth={1.5} className="icon-mark" aria-hidden="true" />
                    </header>
                    {event.coverUrl ? (
                      <figure>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={event.coverUrl} alt="" loading="lazy" decoding="async" />
                      </figure>
                    ) : null}
                    <time className="meta" dateTime={event.startAt}>
                      {dateFormatter.format(new Date(event.startAt))}
                    </time>
                    <h3>{event.name}</h3>
                    <span className="meta">{hosts ? `${copy.hostedBy} ${hosts}` : "LUMA"}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
