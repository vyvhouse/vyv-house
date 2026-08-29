import { ContactAndFooter } from "@/components/home/Footer";
import { Events } from "@/components/home/Events";
import { Guestbook } from "@/components/home/Guestbook";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { Protocol } from "@/components/home/Protocol";
import { Residents } from "@/components/home/Residents";
import { Story } from "@/components/home/Story";
import { guestbookEntries } from "@/data/guestbook";
import { residents } from "@/data/residents";
import { fetchPastEvents, fetchUpcomingEvents } from "@/lib/luma";
import type { Language } from "@/lib/i18n";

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
    <main id="top" className="monograph" lang={lang}>
      <Header lang={lang} />
      <Hero residentCount={residents.length} lang={lang} />
      <Story lang={lang} />
      <Residents residents={residents} lang={lang} />
      <Protocol lang={lang} />
      <Events events={displayedEvents} lang={lang} mode={eventMode} />
      <Guestbook entries={guestbookEntries} lang={lang} />
      <ContactAndFooter lang={lang} />
    </main>
  );
}
