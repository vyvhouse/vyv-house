import Image from "next/image";
import { BookOpen, PenTool, Radio, Waves } from "lucide-react";
import { siteCopy, type Language } from "@/lib/i18n";
import Link from "next/link";

export function Story({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].story;
  const steps = lang === "ko"
    ? [
        { number: "01", title: "가까이 살아갑니다", body: "같은 공간과 식탁을 나누며 서로의 작업이 자연스럽게 보이는 거리를 만듭니다.", image: "/photos/house-session.webp", alt: "VYV House에서 함께 시간을 보내는 사람들", icon: PenTool },
        { number: "02", title: "깊이 몰입합니다", body: "충분히 조용한 시간과 바로 옆에서 얻는 피드백으로 프로젝트를 앞으로 움직입니다.", image: "/photos/house-desk.webp", alt: "VYV House에서 프로젝트에 몰입하는 작업 공간", icon: BookOpen },
        { number: "03", title: "맥락을 나눕니다", body: "함께 발견한 것과 실패한 것까지 나누며 개인보다 더 똑똑한 공간을 만듭니다.", image: "/photos/house-studio.webp", alt: "VYV House에서 작업의 맥락을 나누는 빌더들", icon: Waves },
      ]
    : [
        { number: "01", title: "Live close", body: "Share a home and a table, creating the kind of proximity where good work is easy to see.", image: "/photos/house-session.webp", alt: "People spending time together at VYV House", icon: PenTool },
        { number: "02", title: "Build with focus", body: "Move projects forward with enough quiet to concentrate and useful feedback close at hand.", image: "/photos/house-desk.webp", alt: "A focused workspace at VYV House", icon: BookOpen },
        { number: "03", title: "Share context", body: "Pass along discoveries and failed attempts, making the room smarter than any one person.", image: "/photos/house-studio.webp", alt: "Builders sharing context at VYV House", icon: Waves },
      ];

  return (
    <>
      <section className="method-section">
        <div className="shell">
          <div className="method-heading">
            <p className="method-kicker">{lang === "ko" ? "우리의 방식" : "Our method"}</p>
            <h2>{lang === "ko" ? "VYV House의 방식" : "How VYV works"}</h2>
            <p>{copy.p1}</p>
          </div>
          <ol className="method-grid">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <li key={step.title}>
                  <Icon className="service-icon" size={32} strokeWidth={1.5} />
                  <h3>{step.number} {step.title}</h3>
                  <p>{step.body}</p>
                  <figure>
                    <Image src={step.image} alt={step.alt} fill sizes="(max-width: 700px) calc(100vw - 40px), 33vw" />
                  </figure>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <section className="belief-section">
        <div className="shell">
          <div className="manifesto">
            <h2 className="belief-quote">
              {lang === "en" ? <>A house should make good work easier.</> : <>집은 좋은 작업을 더 쉽게 만들어야 합니다.</>}
            </h2>
            <p>{copy.p2}</p>
            <Link href={lang === "ko" ? "/album?lang=ko" : "/album"} className="btn-ghost">
              {lang === "ko" ? "매니페스토 읽기" : "Read manifesto"}
            </Link>
          </div>
        </div>
      </section>
      <section className="house-film" aria-label={lang === "ko" ? "하우스 영상" : "House film"}>
        <div className="shell">
          <figure className="film-frame">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/photos/house-dinner.webp"
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
            <figcaption>House / Seoul</figcaption>
          </figure>
        </div>
      </section>
      <section className="house-signal" aria-label="Life at VYV House">
        <div className="shell house-signal-frame">
          <div className="signal-media">
            <div className="signal-collage">
              <figure className="collage-main"><Image src="/photos/house-table.webp" alt="Friends gathered around the long table at VYV House" fill loading="eager" sizes="(max-width: 1000px) calc(100vw - 40px), 65vw" /></figure>
              <figure className="collage-top"><Image src="/photos/house-workstation.webp" alt="A workstation running projects at VYV House" fill loading="eager" sizes="(max-width: 700px) 0px, (max-width: 1000px) 24vw, 16vw" /></figure>
              <figure className="collage-bottom"><Image src="/photos/house-demo-group.webp" alt="Builders together after a demo at VYV House" fill loading="eager" sizes="(max-width: 700px) 0px, (max-width: 1000px) 30vw, 19vw" /></figure>
            </div>
            <div className="image-stamp">Capture 001 / house in motion</div>
          </div>
          <div className="signal-note">
            <Radio size={24} strokeWidth={1.5} />
            <p>{copy.signal[0]}<br />{copy.signal[1]}<br /><span>{copy.signal[2]}</span></p>
            <small>{copy.signalBody}</small>
          </div>
        </div>
      </section>
    </>
  );
}
