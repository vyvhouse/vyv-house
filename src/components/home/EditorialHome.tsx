import Image from "next/image";
import Link from "next/link";
import type { CalendarEvent } from "@/types/event";
import type { GuestbookEntry } from "@/types/guestbook";
import type { Resident } from "@/types/resident";
import { residentCopyKo, siteCopy, type Language } from "@/lib/i18n";

type EditorialHomeProps = {
  events: CalendarEvent[];
  eventMode: "upcoming" | "past";
  guestbook: GuestbookEntry[];
  lang: Language;
  residents: Resident[];
};

const houseImages = {
  hero: [
    {
      src: "/photos/house-table.webp",
      alt: "Friends gathered around the long table at VYV House",
      caption: "The shared table, Seoul",
    },
    {
      src: "/photos/house-workstation.webp",
      alt: "A workstation at VYV House",
      caption: "Work in progress, every day",
    },
    {
      src: "/photos/house-dinner.webp",
      alt: "Dinner at VYV House",
      caption: "Dinner conversations, after hours",
    },
  ],
  method: [
    {
      src: "/photos/house-session.webp",
      alt: "People spending time together at VYV House",
    },
    {
      src: "/photos/house-desk.webp",
      alt: "A focused workspace at VYV House",
    },
    {
      src: "/photos/house-studio.webp",
      alt: "Builders sharing context at VYV House",
    },
  ],
};

function LanguageLinks({ lang, album = false }: { lang: Language; album?: boolean }) {
  const base = album ? "/album" : "/";
  return (
    <div className="editorial-language" aria-label={lang === "ko" ? "언어 선택" : "Language selection"}>
      <Link href={base} aria-current={lang === "en" ? "page" : undefined}>EN</Link>
      <span>/</span>
      <Link href={`${base}?lang=ko`} aria-current={lang === "ko" ? "page" : undefined}>KO</Link>
    </div>
  );
}

function Photo({
  alt,
  caption,
  className = "",
  priority = false,
  sizes,
  src,
}: {
  alt: string;
  caption: string;
  className?: string;
  priority?: boolean;
  sizes: string;
  src: string;
}) {
  return (
    <figure className={`editorial-photo ${className}`}>
      <div className="editorial-photo-frame">
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function EditorialHome({
  events,
  eventMode,
  guestbook,
  lang,
  residents,
}: EditorialHomeProps) {
  const copy = siteCopy[lang];
  const isKo = lang === "ko";
  const dateFormatter = new Intl.DateTimeFormat(isKo ? "ko-KR" : "en-US", {
    timeZone: "Asia/Seoul",
    month: "short",
    day: "numeric",
  });

  const method = isKo
    ? [
        ["가까이 살아갑니다", "같은 공간과 식탁을 나누며 서로의 작업이 자연스럽게 보이는 거리를 만듭니다."],
        ["깊이 몰입합니다", "충분히 조용한 시간과 바로 옆에서 얻는 피드백으로 프로젝트를 앞으로 움직입니다."],
        ["맥락을 나눕니다", "함께 발견한 것과 실패한 것까지 나누며 개인보다 더 똑똑한 공간을 만듭니다."],
      ]
    : [
        ["Live close", "Share a home and a table, creating the kind of proximity where good work is easy to see."],
        ["Build with focus", "Move projects forward with enough quiet to concentrate and useful feedback close at hand."],
        ["Share context", "Pass along discoveries and failed attempts, making the room smarter than any one person."],
      ];

  return (
    <main id="top" className="editorial-home" lang={lang}>
      <header className="editorial-nav">
        <a className="editorial-wordmark" href="#top" aria-label="VYV House home">VYV.HOUSE</a>
        <nav aria-label={isKo ? "주요 메뉴" : "Main navigation"}>
          <a href="#about">{isKo ? "소개" : "About"}</a>
          <a href="#residents">{copy.nav.residents}</a>
          <a href="#events">{copy.nav.events}</a>
          <Link href={isKo ? "/album?lang=ko" : "/album"}>{isKo ? "앨범" : "Album"}</Link>
        </nav>
        <LanguageLinks lang={lang} />
      </header>

      <section className="editorial-hero" aria-labelledby="hero-title">
        <div className="contact-sheet contact-sheet-hero">
          {houseImages.hero.map((image, index) => (
            <Photo
              key={image.src}
              {...image}
              className={`hero-photo hero-photo-${index + 1}`}
              priority
              sizes="(max-width: 720px) 100vw, 33vw"
            />
          ))}
        </div>
        <div className="hero-title-row">
          <h1 id="hero-title">VYV HOUSE</h1>
          <p>{isKo ? "서울의 빌더 레지던시" : "A builder residency in Seoul"}</p>
        </div>
      </section>

      <section id="about" className="rust-panel editorial-statement">
        <p className="section-index">01 / {isKo ? "소개" : "ABOUT"}</p>
        <div className="statement-grid">
          <h2>{isKo ? <>가까이 살고,<br />깊이 몰입합니다.</> : <>Live close.<br />Build with focus.</>}</h2>
          <div>
            <p className="statement-lead">{copy.story.p1}</p>
            <p>{copy.story.p2}</p>
          </div>
        </div>
      </section>

      <section className="bone-panel method-section-editorial" aria-labelledby="method-title">
        <div className="section-heading-editorial">
          <p className="section-index">02 / {isKo ? "우리의 방식" : "HOW WE LIVE"}</p>
          <h2 id="method-title">{isKo ? "집의 리듬" : "The rhythm of the house"}</h2>
        </div>
        <div className="contact-sheet method-sheet">
          {houseImages.method.map((image, index) => (
            <Photo
              key={image.src}
              src={image.src}
              alt={image.alt}
              caption={`0${index + 1} — ${method[index][0]}. ${method[index][1]}`}
              className={`method-photo method-photo-${index + 1}`}
              sizes="(max-width: 720px) 100vw, 33vw"
            />
          ))}
        </div>
      </section>

      <section className="house-spread" aria-label={isKo ? "하우스의 일상" : "Life in the house"}>
        <Photo
          src="/photos/house-demo-group.webp"
          alt="Builders together after a demo at VYV House"
          caption={isKo ? "함께 만든 것을 꺼내 놓는 밤" : "A night for showing the work"}
          className="house-spread-main"
          sizes="(max-width: 720px) 100vw, 68vw"
        />
        <div className="house-spread-copy">
          <p className="section-index">03 / HOUSE IN MOTION</p>
          <p className="spread-display">{copy.story.signal.join(" ")}</p>
          <p>{copy.story.signalBody}</p>
        </div>
      </section>

      <section id="residents" className="bone-panel residents-editorial" aria-labelledby="residents-title">
        <div className="section-heading-editorial">
          <p className="section-index">04 / {isKo ? "거주자" : "RESIDENTS"}</p>
          <h2 id="residents-title">{isKo ? "이 집에서 만드는 사람들" : "People building from the house"}</h2>
        </div>
        <ol className="resident-editorial-list">
          {residents.map((resident, index) => (
            <li key={resident.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={resident.avatarUrl} alt="" width="160" height="160" loading="lazy" />
              <span className="resident-number">{String(index + 1).padStart(2, "0")}</span>
              <div className="resident-name">
                <h3>{resident.name}</h3>
                <p>{isKo ? residentCopyKo[resident.id]?.role ?? resident.role : resident.role}</p>
              </div>
              <p className="resident-bio">
                {isKo ? residentCopyKo[resident.id]?.description ?? resident.description : resident.description}
              </p>
              <a href={resident.githubUrl} target="_blank" rel="noreferrer">@{resident.githubId} ↗</a>
            </li>
          ))}
        </ol>
      </section>

      <section className="rust-panel principles-editorial" aria-labelledby="principles-title">
        <div className="section-heading-editorial">
          <p className="section-index">05 / HOUSE PROTOCOL</p>
          <h2 id="principles-title">{isKo ? "작은 원칙, 높은 신뢰" : "Small rules, high trust"}</h2>
        </div>
        <ol>
          {copy.protocol.rules.map(([number, title, description]) => (
            <li key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="log" className="bone-panel guestbook-editorial" aria-labelledby="guestbook-title">
        <div className="section-heading-editorial">
          <p className="section-index">06 / {isKo ? "방명록" : "GUESTBOOK"}</p>
          <h2 id="guestbook-title">{isKo ? "하우스에 남겨진 기록" : "Notes left at the house"}</h2>
        </div>
        <ol>
          {guestbook.slice(0, 6).map((entry, index) => (
            <li key={entry.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <blockquote>“{entry.note}”</blockquote>
              <p>{entry.name}<br />{entry.title ?? (isKo ? "방문자" : "Guest")}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="events" className="bone-panel events-editorial" aria-labelledby="events-title">
        <div className="section-heading-editorial">
          <p className="section-index">07 / {isKo ? "이벤트" : "EVENTS"}</p>
          <h2 id="events-title">
            {eventMode === "upcoming"
              ? isKo ? "다음에 열리는 시간" : "What happens next"
              : isKo ? "함께 보낸 시간" : "What already happened"}
          </h2>
        </div>
        {events.length ? (
          <ol className="event-contact-sheet">
            {events.slice(0, 3).map((event) => (
              <li key={event.id}>
                <a href={event.url.startsWith("http") ? event.url : `https://luma.com/${event.url}`} target="_blank" rel="noreferrer">
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={event.coverUrl} alt="" loading="lazy" />
                    <figcaption>
                      <span>{dateFormatter.format(new Date(event.startAt))}</span>
                      <span>{event.name} ↗</span>
                    </figcaption>
                  </figure>
                </a>
              </li>
            ))}
          </ol>
        ) : (
          <p className="events-empty">{copy.events.emptyTitle}<br />{copy.events.emptyBody}</p>
        )}
      </section>

      <section id="contact" className="rust-panel contact-editorial">
        <p className="section-index">08 / {isKo ? "연락" : "CONTACT"}</p>
        <div>
          <h2>{copy.contact.headline}</h2>
          <a href="mailto:hello@vyv.house">hello@vyv.house ↗</a>
        </div>
        <p>{copy.contact.body}</p>
      </section>

      <footer className="editorial-footer">
        <p>VYV.HOUSE</p>
        <p>{copy.contact.location}</p>
        <div>
          <Link href={isKo ? "/album?lang=ko" : "/album"}>{isKo ? "하우스 앨범" : "House album"}</Link>
          <a href="https://github.com/vyvhouse/vyv-house" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
        <p>© {new Date().getFullYear()} VYV HOUSE</p>
      </footer>
    </main>
  );
}
