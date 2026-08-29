import Image from "next/image";
import { DisplayWord } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Story({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].story;
  const steps =
    lang === "ko"
      ? [
          {
            title: "가까이 살아갑니다",
            body: "같은 공간과 식탁을 나누며 서로의 작업이 자연스럽게 보이는 거리를 만듭니다.",
            image: "/photos/house-session.webp",
            alt: "VYV House에서 함께 시간을 보내는 사람들",
            caption: "가까이 — 같은 식탁, 같은 리듬.",
          },
          {
            title: "깊이 몰입합니다",
            body: "충분히 조용한 시간과 바로 옆에서 얻는 피드백으로 프로젝트를 앞으로 움직입니다.",
            image: "/photos/house-desk.webp",
            alt: "VYV House에서 프로젝트에 몰입하는 작업 공간",
            caption: "몰입 — 고요함과 옆자리 피드백.",
          },
          {
            title: "맥락을 나눕니다",
            body: "함께 발견한 것과 실패한 것까지 나누며 개인보다 더 똑똑한 공간을 만듭니다.",
            image: "/photos/house-studio.webp",
            alt: "VYV House에서 작업의 맥락을 나누는 빌더들",
            caption: "맥락 — 배움이 방에 쌓입니다.",
          },
        ]
      : [
          {
            title: "Live close",
            body: "Share a home and a table, creating the kind of proximity where good work is easy to see.",
            image: "/photos/house-session.webp",
            alt: "People spending time together at VYV House",
            caption: "Live close — same table, same rhythm.",
          },
          {
            title: "Build with focus",
            body: "Move projects forward with enough quiet to concentrate and useful feedback close at hand.",
            image: "/photos/house-desk.webp",
            alt: "A focused workspace at VYV House",
            caption: "Build with focus — quiet and near feedback.",
          },
          {
            title: "Share context",
            body: "Pass along discoveries and failed attempts, making the room smarter than any one person.",
            image: "/photos/house-studio.webp",
            alt: "Builders sharing context at VYV House",
            caption: "Share context — learning accumulates here.",
          },
        ];

  return (
    <>
      <section className="bone-panel" id="about">
        <DisplayWord>ABOUT</DisplayWord>
        <div className="section-intro">
          <p className="subheading">{copy.headline}</p>
          <p className="body-sm">{copy.p1}</p>
        </div>

        <ol className="method-grid">
          {steps.map((step) => (
            <li key={step.title}>
              <figure className="photo-frame">
                <Image src={step.image} alt={step.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
              </figure>
              <p className="photo-caption">
                {step.caption} {step.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rust-panel belief-block" aria-label={lang === "ko" ? "우리가 믿는 것" : "What we believe"}>
        <p className="subheading">
          {lang === "en" ? (
            <>
              “A house should make
              <br />
              good work easier.”
            </>
          ) : (
            <>
              “집은 좋은 작업을
              <br />
              더 쉽게 만들어야 합니다.”
            </>
          )}
        </p>
        <p className="body-sm">{copy.p2}</p>
      </section>

      <section className="bone-panel house-signal" aria-label="Life at VYV House">
        <div className="photo-frame">
          <Image
            src="/photos/house-dinner.webp"
            alt="Residents sharing a late dinner at VYV House"
            fill
            sizes="(max-width: 1000px) 100vw, 65vw"
          />
        </div>
        <div className="signal-note">
          <p>
            {copy.signal[0]}
            <br />
            {copy.signal[1]}
            <br />
            {copy.signal[2]}
          </p>
          <small>{copy.signalBody}</small>
        </div>
      </section>

      <section className="bone-panel" aria-hidden="false">
        <div className="image-row is-two" style={{ marginTop: 0 }}>
          <figure>
            <div className="photo-frame" style={{ aspectRatio: "4 / 3", height: "auto", minHeight: "48svh" }}>
              <Image
                src="/photos/house-fireplace.webp"
                alt="Residents sitting together by the fireplace"
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
              />
            </div>
            <figcaption className="photo-caption">
              {lang === "ko" ? "벽난로 — 집이 모이는 자리." : "Fireplace — where the house gathers."}
            </figcaption>
          </figure>
          <figure>
            <div className="photo-frame" style={{ aspectRatio: "4 / 3", height: "auto", minHeight: "48svh" }}>
              <Image
                src="/photos/house-workstation.webp"
                alt="A workstation running projects at VYV House"
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
              />
            </div>
            <figcaption className="photo-caption">
              {lang === "ko" ? "워크스테이션 — 프로젝트가 돌아가는 곳." : "Workstation — where projects keep running."}
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
