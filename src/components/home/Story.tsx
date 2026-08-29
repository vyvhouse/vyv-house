import Image from "next/image";
import { BookOpen, House, Monitor } from "lucide-react";
import { SectionHead, SectionIndex } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

const icons = [House, Monitor, BookOpen];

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
          },
          {
            title: "깊이 몰입합니다",
            body: "충분히 조용한 시간과 바로 옆에서 얻는 피드백으로 프로젝트를 앞으로 움직입니다.",
            image: "/photos/house-desk.webp",
            alt: "VYV House에서 프로젝트에 몰입하는 작업 공간",
          },
          {
            title: "맥락을 나눕니다",
            body: "함께 발견한 것과 실패한 것까지 나누며 개인보다 더 똑똑한 공간을 만듭니다.",
            image: "/photos/house-studio.webp",
            alt: "VYV House에서 작업의 맥락을 나누는 빌더들",
          },
        ]
      : [
          {
            title: "Live close",
            body: "Share a home and a table, creating the kind of proximity where good work is easy to see.",
            image: "/photos/house-session.webp",
            alt: "People spending time together at VYV House",
          },
          {
            title: "Build with focus",
            body: "Move projects forward with enough quiet to concentrate and useful feedback close at hand.",
            image: "/photos/house-desk.webp",
            alt: "A focused workspace at VYV House",
          },
          {
            title: "Share context",
            body: "Pass along discoveries and failed attempts, making the room smarter than any one person.",
            image: "/photos/house-studio.webp",
            alt: "Builders sharing context at VYV House",
          },
        ];

  return (
    <section className="band" aria-label={lang === "ko" ? "VYV House의 방식" : "How VYV works"}>
      <div className="shell">
        <SectionIndex index="00">{lang === "ko" ? "방식 / 하우스 운영" : "METHOD / HOW IT RUNS"}</SectionIndex>
        <SectionHead
          kicker={lang === "ko" ? "우리의 방식" : "OUR METHOD"}
          title={lang === "ko" ? "VYV House의 방식" : "How VYV works"}
          lede={copy.p1}
        />
        <ol className="frame method-frame">
          {steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <li className="method-cell" key={step.title}>
                <header>
                  <Icon size={32} strokeWidth={1.5} className="icon-mark" aria-hidden="true" />
                  <span className="meta">{String(index + 1).padStart(2, "0")}</span>
                </header>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <figure>
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1080px) 50vw, 400px"
                  />
                </figure>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function Manifesto({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].story;

  return (
    <section className="band" aria-label={lang === "ko" ? "우리가 믿는 것" : "What we believe"}>
      <div className="shell">
        <div className="manifesto">
          <p className="meta">{lang === "ko" ? "우리가 믿는 것" : "WHAT WE BELIEVE"}</p>
          <h2>{copy.headline}</h2>
          <p>{copy.p2}</p>
          <a className="ghost" href="#protocol">
            {lang === "ko" ? "생활 원칙 보기" : "Read the protocol"}
          </a>
        </div>
        <figure className="film">
          <video autoPlay muted loop playsInline poster="/photos/house-dinner.webp" aria-hidden="true">
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
          <figcaption className="meta">
            <span>{lang === "ko" ? "기록 001 / 움직이는 하우스" : "CAPTURE 001 / HOUSE IN MOTION"}</span>
            <span>{copy.signal.join(" ")}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
