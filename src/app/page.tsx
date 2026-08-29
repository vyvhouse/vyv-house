import { ContactAndFooter } from "@/components/home/Footer";
import { Guestbook } from "@/components/home/Guestbook";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { HousePrinciples } from "@/components/home/HousePrinciples";
import { Protocol } from "@/components/home/Protocol";
import { Residents } from "@/components/home/Residents";
import { SectionLabel } from "@/components/home/Brand";
import { Story } from "@/components/home/Story";
import { guestbookEntries } from "@/data/guestbook";
import { residents } from "@/data/residents";
import { fetchPastEvents, fetchUpcomingEvents } from "@/lib/luma";
import type { Language } from "@/lib/i18n";
import { EventGallery } from "@/components/home/EventGallery";
import { EventsShowcase } from "./EventsShowcase";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "ko" ? "ko" : "en";
  const [upcomingEvents, pastEvents] = await Promise.all([fetchUpcomingEvents(), fetchPastEvents()]);
  const eventMode = upcomingEvents.length > 0 ? "upcoming" : "past";
  const displayedEvents = eventMode === "upcoming" ? upcomingEvents : pastEvents;

  return (
    <main id="top" className="living-system" lang={lang}>
      <Header lang={lang} />
      <Hero residentCount={residents.length} lang={lang} />
      <Story lang={lang} />
      <hr className="section-rule" />
      <HousePrinciples lang={lang} />
      <hr className="section-rule" />
      <Residents residents={residents} lang={lang} />
      <hr className="section-rule" />
      <Guestbook entries={guestbookEntries} lang={lang} />
      <hr className="section-rule" />
      <Protocol lang={lang} />
      <hr className="section-rule" />
      <section id="events" className="section">
        <div className="section-inner">
          <SectionLabel index="04">{lang === "ko" ? "이벤트" : "Events"}</SectionLabel>
          <EventsShowcase
            lang={lang}
            mode={eventMode}
            eventsSlot={<EventGallery events={displayedEvents} lang={lang} emptyState={eventMode} />}
          />
        </div>
      </section>
      <hr className="section-rule" />
      <ContactAndFooter lang={lang} />
    </main>
  );
}
