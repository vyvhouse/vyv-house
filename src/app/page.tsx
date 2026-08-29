import { ContactAndFooter } from "@/components/home/Footer";
import { Guestbook } from "@/components/home/Guestbook";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { HousePrinciples } from "@/components/home/HousePrinciples";
import { Protocol } from "@/components/home/Protocol";
import { Residents } from "@/components/home/Residents";
import { SectionDivider, SectionLabel } from "@/components/home/Brand";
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
  const [upcomingEvents, pastEvents] = await Promise.all([
    fetchUpcomingEvents(),
    fetchPastEvents(),
  ]);
  const eventMode = upcomingEvents.length > 0 ? "upcoming" : "past";
  const displayedEvents = eventMode === "upcoming" ? upcomingEvents : pastEvents;

  return (
    <main id="top" className="hyper-page" lang={lang}>
      <Header lang={lang} />
      <Hero residentCount={residents.length} lang={lang} />
      <Story lang={lang} />
      <HousePrinciples lang={lang} />
      <Residents residents={residents} lang={lang} />
      <Guestbook entries={guestbookEntries} lang={lang} />
      <Protocol lang={lang} />

      {/* Events Section */}
      <section id="events" className="hyper-section">
        <div className="hyper-container">
          <SectionLabel index="07">CALENDAR / RUNTIME_EVENTS</SectionLabel>
          <EventsShowcase
            lang={lang}
            mode={eventMode}
            eventsSlot={<EventGallery events={displayedEvents} lang={lang} emptyState={eventMode} />}
          />
        </div>
      </section>

      <SectionDivider />

      <ContactAndFooter lang={lang} />
    </main>
  );
}
