import Image from "next/image";
import { DisplayMarker } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Story({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].story;
  const steps =
    lang === "ko"
      ? [
          {
            number: "01",
            title: "가까이 살아갑니다",
            body: "같은 공간과 식탁을 나누며 서로의 작업이 자연스럽게 보이는 거리를 만듭니다.",
            image: "/photos/house-session.webp",
            alt: "VYV House에서 함께 시간을 보내는 사람들",
            caption: "함께하는 시간.",
          },
          {
            number: "02",
            title: "깊이 몰입합니다",
            body: "충분히 조용한 시간과 바로 옆에서 얻는 피드백으로 프로젝트를 앞으로 움직입니다.",
            image: "/photos/house-desk.webp",
            alt: "VYV House에서 프로젝트에 몰입하는 작업 공간",
            caption: "집중을 위한 책상.",
          },
          {
            number: "03",
            title: "맥락을 나눕니다",
            body: "함께 발견한 것과 실패한 것까지 나누며 개인보다 더 똑똑한 공간을 만듭니다.",
            image: "/photos/house-studio.webp",
            alt: "VYV House에서 작업의 맥락을 나누는 빌더들",
            caption: "작업실의 맥락.",
          },
        ]
      : [
          {
            number: "01",
            title: "Live close",
            body: "Share a home and a table, creating the kind of proximity where good work is easy to see.",
            image: "/photos/house-session.webp",
            alt: "People spending time together at VYV House",
            caption: "Time spent together.",
          },
          {
            number: "02",
            title: "Build with focus",
            body: "Move projects forward with enough quiet to concentrate and useful feedback close at hand.",
            image: "/photos/house-desk.webp",
            alt: "A focused workspace at VYV House",
            caption: "A desk for deep work.",
          },
          {
            number: "03",
            title: "Share context",
            body: "Pass along discoveries and failed attempts, making the room smarter than any one person.",
            image: "/photos/house-studio.webp",
            alt: "Builders sharing context at VYV House",
            caption: "Context in the studio.",
          },
        ];

  return (
    <>
      <section className="bone-panel section-block">
        <DisplayMarker>{lang === "ko" ? "HOUSE" : "HOUSE"}</DisplayMarker>
        <p className="intro-copy">{copy.p1}</p>
      </section>

      <section className="bone-panel">
        <div className="image-row image-row--3">
          {steps.map((step) => (
            <figure className="photo-frame" key={step.title}>
              <div className="photo-frame__media">
                <Image src={step.image} alt={step.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
              </div>
              <figcaption className="caption">
                {step.number} — {step.caption}
              </figcaption>
              <h3 className="body-copy" style={{ marginTop: 12 }}>
                {step.title}
              </h3>
              <p className="caption" style={{ marginTop: 8 }}>
                {step.body}
              </p>
            </figure>
          ))}
        </div>
        <DisplayMarker>{lang === "ko" ? "방식" : "METHOD"}</DisplayMarker>
      </section>

      <section className="rust-panel belief-block" aria-label={lang === "ko" ? "우리가 믿는 것" : "What we believe"}>
        <p className="belief-quote">
          {lang === "en" ? (
            <>
              “A house should make
              <br />
              good work easier.”
            </>
          ) : (
            <>
              “집은 좋은 작업을
              <br />더 쉽게 만들어야 합니다.”
            </>
          )}
        </p>
        <p className="belief-note">{copy.p2}</p>
      </section>

      <section className="bone-panel section-block--tight" aria-label="Life at VYV House">
        <div className="image-row image-row--2">
          <figure className="photo-frame">
            <div className="photo-frame__media photo-frame__media--landscape">
              <Image
                src="/photos/house-workstation.webp"
                alt="A workstation running projects at VYV House"
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
              />
            </div>
            <figcaption className="caption">
              {lang === "ko" ? "프로젝트가 돌아가는 워크스테이션." : "A workstation mid-project."}
            </figcaption>
          </figure>
          <figure className="photo-frame">
            <div className="photo-frame__media photo-frame__media--landscape">
              <Image
                src="/photos/house-demo-group.webp"
                alt="Builders together after a demo at VYV House"
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
              />
            </div>
            <figcaption className="caption">
              {lang === "ko" ? "데모가 끝난 뒤의 사람들." : "After a demo night."}
            </figcaption>
          </figure>
        </div>
        <DisplayMarker>{lang === "ko" ? "현장" : "STUDIO"}</DisplayMarker>
        <p className="intro-copy">
          {copy.signal.join(" ")} {copy.signalBody}
        </p>
      </section>
    </>
  );
}
