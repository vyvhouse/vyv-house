import Image from "next/image";
import { Marker } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

const methodImages = [
  { src: "/photos/house-table.webp", caption: "table" },
  { src: "/photos/house-desk.webp", caption: "desk" },
  { src: "/photos/house-workstation.webp", caption: "workstation" },
] as const;

export function Story({ lang }: { lang: Language }) {
  const { story, method, captions, markers, defaults } = siteCopy[lang];

  return (
    <>
      <section className="band statement" aria-labelledby="about">
        <p className="lede">{story.p1}</p>
        <Marker id="about">{markers.about}</Marker>
      </section>

      <section className="band" aria-labelledby="method">
        <div className="sheet sheet-3 sheet-portrait">
          {method.steps.map((step, index) => (
            <figure key={step.title}>
              <div className="frame">
                <Image
                  src={methodImages[index].src}
                  alt={captions[methodImages[index].caption]}
                  fill
                  sizes="(max-width: 700px) 100vw, 33vw"
                />
              </div>
              <figcaption>
                <span>{step.number} — {step.title}</span>
                <span>{step.body}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Marker id="method">{markers.method}</Marker>
      </section>

      <section className="band band-rust" aria-labelledby="belief">
        <Marker id="belief" className="panel-quote">{markers.belief}</Marker>
        <div className="panel-note">
          <span className="caption">{story.beliefLabel}</span>
          <p>{story.p2}</p>
        </div>
        <ol className="rules rules-numbered" aria-label={defaults.label}>
          {defaults.items.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="band" aria-labelledby="house">
        <div className="sheet sheet-2 sheet-landscape">
          <figure>
            <div className="frame">
              <Image
                src="/photos/house-fireplace.webp"
                alt={captions.fireplace}
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
              />
            </div>
            <figcaption>{captions.fireplace}</figcaption>
          </figure>
          <figure>
            <div className="frame">
              <Image
                src="/photos/house-demo-group.webp"
                alt={captions.demoGroup}
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
              />
            </div>
            <figcaption>{captions.demoGroup}</figcaption>
          </figure>
        </div>
        <Marker id="house">{markers.house}</Marker>
      </section>
    </>
  );
}
