import type { ReactNode } from "react";
import { DisplayMarker } from "@/components/home/Brand";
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
    <>
      <DisplayMarker>{lang === "ko" ? "이벤트" : "EVENTS"}</DisplayMarker>
      <div className="events-layout">
        <div>
          <p className="events-kicker">{copy.label}</p>
          <h2 className="events-title">
            {isUpcoming ? copy.next : copy.done} {isUpcoming ? copy.nextHighlight : copy.doneHighlight}
          </h2>
          <p>{isUpcoming ? copy.upcomingBody : copy.pastBody}</p>
        </div>
        <div className="events-canvas">{eventsSlot}</div>
      </div>
    </>
  );
}
