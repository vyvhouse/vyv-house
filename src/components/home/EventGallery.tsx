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
      <div style={{ padding: "60px 20px", textAlign: "left" }}>
        <h3 style={{ fontFamily: "var(--font-display-grotesk)", fontSize: "24px", fontWeight: 500, letterSpacing: "-0.02em" }}>
          {emptyState === "upcoming" ? copy.emptyTitle : lang === "ko" ? "지난 이벤트가 없습니다" : "No past events yet"}
        </h3>
        <p style={{ fontSize: "16px", lineHeight: "1.5", marginTop: "12px", maxWidth: "48ch" }}>
          {emptyState === "upcoming" ? copy.emptyBody : lang === "ko" ? "첫 이벤트가 끝나면 이곳에 자동으로 기록됩니다." : "Completed events will be archived here automatically."}
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "0",
      }}
    >
      {events.map((event, index) => {
        const dateLabel = dateFormatter.format(new Date(event.startAt));
        const hosts = event.hosts.slice(0, 3).join(", ");

        return (
          <div
            key={event.id}
            style={{
              borderRight: "1px solid var(--color-ink)",
              borderBottom: "1px solid var(--color-ink)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <a
              href={eventUrl(event.url)}
              target="_blank"
              rel="noreferrer"
              style={{ display: "block", textDecoration: "none" }}
            >
              <div className="manna-image-frame" style={{ height: "260px", border: "none", borderBottom: "1px solid var(--color-ink)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={event.coverUrl}
                  alt={event.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  loading="lazy"
                />
              </div>

              <div style={{ padding: "20px" }}>
                <span className="manna-caption" style={{ margin: 0, fontWeight: 500 }}>
                  EVENT_{String(index + 1).padStart(2, "0")} · {dateLabel}
                </span>

                <h3
                  style={{
                    fontFamily: "var(--font-display-grotesk)",
                    fontSize: "20px",
                    fontWeight: 500,
                    letterSpacing: "-0.02em",
                    marginTop: "12px",
                    marginBottom: "8px",
                  }}
                >
                  {event.name}
                </h3>

                {hosts && (
                  <p style={{ fontSize: "14px", lineHeight: "1.4", color: "var(--color-ink)" }}>
                    {copy.hostedBy}: {hosts}
                  </p>
                )}
              </div>
            </a>
          </div>
        );
      })}
    </div>
  );
}
