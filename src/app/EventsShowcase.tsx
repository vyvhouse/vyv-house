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
    <div className="events-layout">
      <div className="events-copy">
        <div className="editorial-kicker">{copy.label}</div>
        <h2 className="font-display">
          {isUpcoming ? copy.next : copy.done}{" "}
          <span>{isUpcoming ? copy.nextHighlight : copy.doneHighlight}</span>
        </h2>
        <p>{isUpcoming ? copy.upcomingBody : copy.pastBody}</p>
      </div>
      <div className="events-canvas">{eventsSlot}</div>
    </div>
  );
}
