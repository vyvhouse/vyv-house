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
      <div className="event-empty">
        <p className="intro">
          {emptyState === "upcoming"
            ? `${copy.emptyTitle} ${copy.emptyBody}`
            : lang === "ko"
              ? "지난 이벤트가 없습니다. 첫 이벤트가 끝나면 이곳에 자동으로 기록됩니다."
              : "No past events yet. Completed events will be archived here automatically."}
        </p>
      </div>
    );
  }

  return (
    <ol className="event-sheet">
      {events.map((event) => {
        const dateLabel = dateFormatter.format(new Date(event.startAt));
        const hosts = event.hosts.slice(0, 3).join(", ");

        return (
          <li key={event.id}>
            <figure className="photo">
              <a href={eventUrl(event.url)} target="_blank" rel="noreferrer" aria-label={`${event.name} — ${dateLabel}`}>
                <div className="photo-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={event.coverUrl} alt="" loading="lazy" decoding="async" />
                </div>
              </a>
              <figcaption className="caption">
                {dateLabel}. {event.name}
                {hosts ? ` ${copy.hostedBy} ${hosts}.` : ""}
                {event.location ? ` ${event.location}` : ""}
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ol>
  );
}
