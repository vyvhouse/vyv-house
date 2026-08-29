import type { CalendarEvent } from "@/types/event";
import { RemotePlate } from "./Brand";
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
        <p>
          {emptyState === "upcoming"
            ? `${copy.emptyTitle}. ${copy.emptyBody}`
            : lang === "ko"
              ? "지난 이벤트가 없습니다. 첫 이벤트가 끝나면 이곳에 기록됩니다."
              : "No past events yet. Completed events will be archived here."}
        </p>
      </div>
    );
  }

  return (
    <ol className="event-sheet">
      {events.map((event) => {
        const dateLabel = dateFormatter.format(new Date(event.startAt));
        const hosts = event.hosts.slice(0, 3).join(", ");
        const caption = hosts ? `${dateLabel}. ${event.name}. ${copy.hostedBy} ${hosts}.` : `${dateLabel}. ${event.name}.`;

        return (
          <li key={event.id}>
            <RemotePlate
              src={event.coverUrl}
              alt={event.name}
              caption={caption}
              href={eventUrl(event.url)}
            />
          </li>
        );
      })}
    </ol>
  );
}
