import { Plate } from "./Brand";
import { siteCopy, type Language } from "@/lib/i18n";

export function Story({ lang }: { lang: Language }) {
  const copy = siteCopy[lang].story;
  const method =
    lang === "ko"
      ? [
          { src: "/photos/house-session.webp", alt: "VYV House에서 함께 시간을 보내는 사람들", caption: "가까이 살아갑니다" },
          { src: "/photos/house-desk.webp", alt: "VYV House에서 프로젝트에 몰입하는 작업 공간", caption: "깊이 몰입합니다" },
          { src: "/photos/house-studio.webp", alt: "VYV House에서 작업의 맥락을 나누는 빌더들", caption: "맥락을 나눕니다" },
        ]
      : [
          { src: "/photos/house-session.webp", alt: "People spending time together at VYV House", caption: "Live close" },
          { src: "/photos/house-desk.webp", alt: "A focused workspace at VYV House", caption: "Build with focus" },
          { src: "/photos/house-studio.webp", alt: "Builders sharing context at VYV House", caption: "Share context" },
        ];

  const rooms =
    lang === "ko"
      ? [
          { src: "/photos/house-workstation.webp", alt: "VYV House의 워크스테이션", caption: "워크스테이션" },
          { src: "/photos/house-demo-group.webp", alt: "데모 이후 함께한 빌더들", caption: "데모가 끝난 뒤" },
        ]
      : [
          { src: "/photos/house-workstation.webp", alt: "A workstation at VYV House", caption: "Workstation" },
          { src: "/photos/house-demo-group.webp", alt: "Builders together after a demo", caption: "After a demo" },
        ];

  return (
    <>
      <section aria-label={lang === "ko" ? "우리의 방식" : "How the house works"}>
        <div className="image-row image-row-3">
          {method.map((frame) => (
            <Plate
              key={frame.src}
              src={frame.src}
              alt={frame.alt}
              caption={frame.caption}
              sizes="(max-width: 700px) 100vw, 33vw"
            />
          ))}
        </div>
        <div className="marker">
          <h2 className="display-word">METHOD</h2>
        </div>
        <div className="intro">
          <p>{copy.p1}</p>
          <p>{copy.p2}</p>
        </div>
      </section>

      <section aria-label={lang === "ko" ? "공간" : "The room"}>
        <div className="image-row image-row-2">
          {rooms.map((frame) => (
            <Plate
              key={frame.src}
              src={frame.src}
              alt={frame.alt}
              caption={frame.caption}
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          ))}
        </div>
        <div className="marker">
          <h2 className="display-word">ROOM</h2>
        </div>
        <div className="intro">
          <p>
            {copy.signal[0]} {copy.signal[1]} {copy.signal[2]}
          </p>
          <p>{copy.signalBody}</p>
        </div>
      </section>
    </>
  );
}
