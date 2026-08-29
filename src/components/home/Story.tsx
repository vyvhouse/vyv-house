import Image from "next/image";
import { BookOpen, House, PenLine } from "lucide-react";
import { siteCopy, type Language } from "@/lib/i18n";

export function Story({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].story;
  const steps = lang === "ko"
    ? [
        { number: "01", title: "가까이 살아갑니다", body: "같은 공간과 식탁을 나누며 서로의 작업이 자연스럽게 보이는 거리를 만듭니다.", image: "/photos/house-session.webp", alt: "VYV House에서 함께 시간을 보내는 사람들", Icon: House },
        { number: "02", title: "깊이 몰입합니다", body: "충분히 조용한 시간과 바로 옆에서 얻는 피드백으로 프로젝트를 앞으로 움직입니다.", image: "/photos/house-desk.webp", alt: "VYV House에서 프로젝트에 몰입하는 작업 공간", Icon: PenLine },
        { number: "03", title: "맥락을 나눕니다", body: "함께 발견한 것과 실패한 것까지 나누며 개인보다 더 똑똑한 공간을 만듭니다.", image: "/photos/house-studio.webp", alt: "VYV House에서 작업의 맥락을 나누는 빌더들", Icon: BookOpen },
      ]
    : [
        { number: "01", title: "Live close", body: "Share a home and a table, creating the kind of proximity where good work is easy to see.", image: "/photos/house-session.webp", alt: "People spending time together at VYV House", Icon: House },
        { number: "02", title: "Build with focus", body: "Move projects forward with enough quiet to concentrate and useful feedback close at hand.", image: "/photos/house-desk.webp", alt: "A focused workspace at VYV House", Icon: PenLine },
        { number: "03", title: "Share context", body: "Pass along discoveries and failed attempts, making the room smarter than any one person.", image: "/photos/house-studio.webp", alt: "Builders sharing context at VYV House", Icon: BookOpen },
      ];

  return (
    <>
      <section className="section">
        <div className="section-inner manifesto">
          <h2>{lang === "ko" ? "왜 VYV House인가?" : "Why VYV House?"}</h2>
          <p>{copy.p1}</p>
          <p>{copy.p2}</p>
          <a href="#protocol" className="btn-ghost">
            {lang === "ko" ? "원칙 읽기" : "Read protocol"}
          </a>
        </div>
      </section>
      <hr className="section-rule" />

      <section className="section">
        <div className="section-inner">
          <div className="section-heading centered">
            <p className="section-kicker">{lang === "ko" ? "우리의 방식" : "Our method"}</p>
            <h2>{lang === "ko" ? "VYV House의 방식" : "How VYV works"}</h2>
            <p>{copy.signalBody}</p>
          </div>
          <ol className="method-grid">
            {steps.map((step) => (
              <li key={step.title}>
                <figure>
                  <Image src={step.image} alt={step.alt} fill sizes="(max-width: 700px) calc(100vw - 40px), 33vw" />
                </figure>
                <step.Icon className="service-icon" strokeWidth={1.5} color="#6f6759" />
                <h3>
                  {step.number} / {step.title}
                </h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <hr className="section-rule" />

      <section className="section" aria-label="Life at VYV House">
        <div className="section-inner">
          <div className="film-frame">
            <video autoPlay muted loop playsInline poster="/photos/house-dinner.webp">
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
            <span className="film-caption">House in motion / Seoul</span>
          </div>
          <div className="house-mosaic">
            <figure>
              <Image src="/photos/house-table.webp" alt="Friends gathered around the long table at VYV House" fill sizes="(max-width: 700px) 100vw, 50vw" />
            </figure>
            <figure>
              <Image src="/photos/house-workstation.webp" alt="A workstation running projects at VYV House" fill sizes="(max-width: 700px) 100vw, 25vw" />
            </figure>
            <figure>
              <Image src="/photos/house-fireplace.webp" alt="Residents sitting together by the fireplace" fill sizes="(max-width: 700px) 100vw, 25vw" />
            </figure>
            <figure>
              <Image src="/photos/house-demo-group.webp" alt="Builders together after a demo at VYV House" fill sizes="(max-width: 700px) 100vw, 50vw" />
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
