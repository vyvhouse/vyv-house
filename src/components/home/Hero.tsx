import Image from "next/image";
import { Marker } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Hero({ residentCount, lang }: { residentCount: number; lang: Language }) {
  const { hero, ledger, captions, markers } = siteCopy[lang];

  return (
    <section className="band hero" aria-label="VYV House">
      <p className="index-line">
        <span>{hero.index}</span>
        <span>{hero.place}</span>
      </p>

      <div className="sheet sheet-3 sheet-tall">
        <figure>
          <div className="frame">
            <video autoPlay muted loop playsInline poster="/photos/house-dinner.webp" aria-hidden="true">
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
          </div>
          <figcaption>{captions.film}</figcaption>
        </figure>
        <figure>
          <div className="frame">
            <Image
              src="/photos/house-session.webp"
              alt={captions.session}
              fill
              priority
              sizes="(max-width: 700px) 100vw, 33vw"
            />
          </div>
          <figcaption>{captions.session}</figcaption>
        </figure>
        <figure>
          <div className="frame">
            <Image
              src="/photos/house-studio.webp"
              alt={captions.studio}
              fill
              priority
              sizes="(max-width: 700px) 100vw, 33vw"
            />
          </div>
          <figcaption>{captions.studio}</figcaption>
        </figure>
      </div>

      <div className="ledger">
        <div><span>{ledger.format}</span><span>{ledger.residency}</span></div>
        <div><span>{ledger.residents}</span><span>{residentCount} {ledger.people}</span></div>
        <div><span>{ledger.location}</span><span>{ledger.city}</span></div>
        <div><span>{ledger.status}</span><span>{ledger.open}</span></div>
      </div>

      <Marker level={1}>
        {markers.hero[0]}
        <br />
        {markers.hero[1]}
      </Marker>
    </section>
  );
}
