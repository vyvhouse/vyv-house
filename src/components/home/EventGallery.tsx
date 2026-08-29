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
      <div className="events-empty">
        <p>{emptyState === "upcoming" ? copy.emptyTitle : copy.emptyPastTitle}</p>
        <p>{emptyState === "upcoming" ? copy.emptyBody : copy.emptyPastBody}</p>
      </div>
    );
  }

  return (
    <ol className="grid-frames grid-2">
      {events.map((event) => {
        const dateLabel = dateFormatter.format(new Date(event.startAt));
        const hosts = event.hosts.slice(0, 3).join(", ");

        return (
          <li key={event.id}>
            <figure>
              <a className="frame event-frame" href={eventUrl(event.url)} target="_blank" rel="noreferrer">
                {/* Cover art is hosted by Luma and sized by their CDN. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={event.coverUrl} alt="" loading="lazy" decoding="async" />
              </a>
              <figcaption>
                <span>
                  <time dateTime={event.startAt}>{dateLabel}</time>
                  {event.location ? ` — ${event.location}` : ""}
                </span>
                <span>
                  <a href={eventUrl(event.url)} target="_blank" rel="noreferrer">{event.name}</a>
                </span>
                {hosts ? <span>{copy.hostedBy} {hosts}</span> : null}
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ol>
  );
}
