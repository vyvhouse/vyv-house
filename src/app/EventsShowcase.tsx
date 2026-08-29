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
    <section id="events" className="bone-band">
      {eventsSlot}
      <div className="marker">
        <h2 className="display-word">EVENTS</h2>
      </div>
      <div className="running">
        <p>{isUpcoming ? copy.upcomingBody : copy.pastBody}</p>
      </div>
    </section>
  );
}
