"use client";

import { parseAsStringLiteral, useQueryState } from "nuqs";
import { EventGallery } from "@/components/home/EventGallery";
import { siteCopy, type Language } from "@/lib/i18n";
import type { CalendarEvent } from "@/types/event";

export const EVENT_MODES = ["upcoming", "past"] as const;
export type EventMode = (typeof EVENT_MODES)[number];

type Props = {
  lang: Language;
  defaultMode: EventMode;
  upcomingEvents: CalendarEvent[];
  pastEvents: CalendarEvent[];
  loading?: boolean;
};

export function EventsShowcase({
  lang,
  defaultMode,
  upcomingEvents,
  pastEvents,
  loading = false,
}: Props) {
  const [mode, setMode] = useQueryState(
    "events",
    parseAsStringLiteral(EVENT_MODES)
      .withDefault(defaultMode)
      .withOptions({ history: "replace", clearOnDefault: true }),
  );
  const copy = siteCopy[lang].events;
  const isUpcoming = mode === "upcoming";
  const displayedEvents = isUpcoming ? upcomingEvents : pastEvents;

  const tabs: Array<{ id: EventMode; label: string; count: number }> = [
    {
      id: "upcoming",
      label: lang === "ko" ? "예정된 이벤트" : "Upcoming",
      count: upcomingEvents.length,
    },
    {
      id: "past",
      label: lang === "ko" ? "지난 이벤트" : "Past",
      count: pastEvents.length,
    },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
      <div>
        <div className="editorial-kicker editorial-kicker-pink signal-kicker-pink mb-5">{copy.label}</div>
        <h2 className="font-display text-4xl tracking-[-0.03em] md:text-6xl">
          {isUpcoming ? copy.next : copy.done}{" "}
          <span className={isUpcoming ? "highlight-block-pink signal-highlight-pink" : "highlight-block-green"}>
            {isUpcoming ? copy.nextHighlight : copy.doneHighlight}
          </span>
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-6 text-white/65 md:text-base">
          {isUpcoming ? copy.upcomingBody : copy.pastBody}
        </p>
        <div
          className="events-tabs"
          role="tablist"
          aria-label={lang === "ko" ? "이벤트 필터" : "Event timeline"}
        >
          {tabs.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={active ? "is-active" : undefined}
                onClick={() => void setMode(tab.id)}
              >
                <span>{tab.label}</span>
                <span className="events-tab-count">{tab.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="events-canvas">
        <EventGallery
          events={displayedEvents}
          lang={lang}
          emptyState={mode}
          loading={loading}
        />
      </div>
    </div>
  );
}
