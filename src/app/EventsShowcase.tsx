import type { ReactNode } from "react";
import { Marker } from "@/components/home/Brand";
import { siteCopy, type Language } from "@/lib/i18n";

type Props = {
  eventsSlot: ReactNode;
  lang: Language;
  mode: "upcoming" | "past";
};

export function EventsShowcase({ eventsSlot, lang, mode }: Props) {
  const { events, markers } = siteCopy[lang];
  const isUpcoming = mode === "upcoming";

  return (
    <section id="events" className="band" aria-labelledby="events-marker">
      <p className="index-line">
        <span>{isUpcoming ? events.upcomingLabel : events.pastLabel}</span>
        <span>{events.rhythmsLabel}</span>
      </p>

      <ol className="rules rules-pair">
        {events.rhythms.map(([label, detail]) => (
          <li key={label}>
            <h3>{label}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>

      <p className="note events-body">{isUpcoming ? events.upcomingBody : events.pastBody}</p>

      {eventsSlot}

      <Marker id="events-marker">{markers.events}</Marker>
    </section>
  );
}
