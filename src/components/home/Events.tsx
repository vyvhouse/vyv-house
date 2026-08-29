import type { CalendarEvent } from "@/types/event";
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
  const dateFormatter = new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-US", {
    timeZone: "Asia/Seoul",
    month: lang === "ko" ? "long" : "short",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  });
  const markerNote =
    mode === "upcoming"
      ? `${copy.next} ${copy.nextHighlight} — ${copy.upcomingBody}`
      : `${copy.done} ${copy.doneHighlight} — ${copy.pastBody}`;

  return (
    <section id="events" aria-label={copy.label}>
      <div className="section-marker">
        <h2 className="display-word">EVENTS</h2>
        <span className="marker-note">{markerNote}</span>
      </div>

      {events.length === 0 ? (
        <div className="event-empty">
          <span className="caption">{copy.emptyTitle}</span>
          <p>{copy.emptyBody}</p>
        </div>
      ) : (
        <div className="event-sheet">
          {events.map((event) => {
            const dateLabel = dateFormatter.format(new Date(event.startAt));
            const hosts = event.hosts.slice(0, 3).join(", ");
            return (
              <figure key={event.id}>
                <div className="plate-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={event.coverUrl} alt="" loading="lazy" decoding="async" />
                </div>
                <figcaption>
                  <time dateTime={event.startAt}>{dateLabel}</time>
                  {event.location ? <> · {event.location}</> : null}
                  <a className="event-name" href={eventUrl(event.url)} target="_blank" rel="noreferrer">
                    {event.name}
                  </a>
                  {hosts ? (
                    <>
                      {copy.hostedBy} {hosts}
                    </>
                  ) : null}
                </figcaption>
              </figure>
            );
          })}
        </div>
      )}
    </section>
  );
}
