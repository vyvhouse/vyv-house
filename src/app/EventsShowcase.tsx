import type { ReactNode } from "react";
import { siteCopy, type Language } from "@/lib/i18n";
import { DisplayWord } from "@/components/home/Photo";

type Props = {
  eventsSlot: ReactNode;
  lang: Language;
  mode: "upcoming" | "past";
};

export function EventsShowcase({ eventsSlot, lang, mode }: Props) {
  const copy = siteCopy[lang].events;
  const marks = siteCopy[lang].marks;
  const isUpcoming = mode === "upcoming";

  return (
    <section id="events" className="surface-bone">
      {eventsSlot}
      <DisplayWord>{marks.events}</DisplayWord>
      <div className="band">
        <p className="intro">{isUpcoming ? copy.upcomingBody : copy.pastBody}</p>
      </div>
    </section>
  );
}
