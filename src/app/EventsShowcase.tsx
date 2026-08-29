import type { ReactNode } from "react";
import { siteCopy, type Language } from "@/lib/i18n";

type Props = {
  eventsSlot: ReactNode;
  lang: Language;
  mode: "upcoming" | "past";
};

export function EventsShowcase({ eventsSlot, lang, mode }: Props) {
  const copy = siteCopy[lang].events;
  const isUpcoming = mode === "upcoming";

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-heading-lg-400">
            {isUpcoming ? (
              lang === "ko" ? "예정된 이벤트" : "Upcoming events"
            ) : (
              lang === "ko" ? "지난 이벤트" : "Past gatherings"
            )}
          </h2>
        </div>
        <p className="text-body-400 max-w-md">
          {isUpcoming ? copy.upcomingBody : copy.pastBody}
        </p>
      </div>

      <div className="events-canvas w-full">{eventsSlot}</div>
    </div>
  );
}
