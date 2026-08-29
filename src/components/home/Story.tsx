import { siteCopy, type Language } from "@/lib/i18n";
import { DisplayWord, Photo } from "./Photo";

export function Story({ lang }: { lang: Language }) {
  const { story, captions, marks } = siteCopy[lang];

  return (
    <>
      <section className="surface-bone" aria-label={marks.house}>
        <div className="image-row image-row-2 image-row-tall">
          <Photo
            src="/photos/house-desk.webp"
            alt={lang === "ko" ? "VYV House에서 프로젝트에 몰입하는 작업 공간" : "A focused workspace at VYV House"}
            caption={captions.desk}
            sizes="(max-width: 700px) 100vw, 50vw"
          />
          <Photo
            src="/photos/house-studio.webp"
            alt={lang === "ko" ? "VYV House의 스튜디오" : "A quiet shared workspace at VYV House"}
            caption={captions.studio}
            sizes="(max-width: 700px) 100vw, 50vw"
          />
        </div>
        <DisplayWord>{marks.house}</DisplayWord>
      </section>

      <section className="surface-rust" aria-label={marks.about}>
        <DisplayWord>{marks.about}</DisplayWord>
        <div className="band stack">
          <p className="intro">{story.headline}</p>
          <p className="intro">{story.p1}</p>
          <p className="intro">{story.p2}</p>
        </div>
        <ol className="rule-list band">
          {(lang === "ko"
            ? [
                "작업 가까이에서 살아갑니다",
                "설명보다 더 많이 세상에 내놓습니다",
                "의견보다 맥락을 먼저 나눕니다",
                "공개적으로 실험하고, 조용히 다듬습니다",
                "개인보다 더 똑똑한 공간을 만듭니다",
              ]
            : [
                "live close to the work",
                "ship more than you explain",
                "share context before you share opinions",
                "prototype in public, refine in private",
                "make the room smarter than the individual",
              ]
          ).map((principle, index) => (
            <li key={principle}>
              <h3>
                {String(index + 1).padStart(2, "0")} {principle}
              </h3>
            </li>
          ))}
        </ol>
      </section>

      <section className="surface-bone" aria-label={marks.method}>
        <div className="image-row image-row-3 image-row-tall">
          <Photo
            src="/photos/house-session.webp"
            alt={lang === "ko" ? "VYV House에서 함께 시간을 보내는 사람들" : "People spending time together at VYV House"}
            caption={captions.session}
            sizes="(max-width: 700px) 100vw, 33vw"
          />
          <Photo
            src="/photos/house-workstation.webp"
            alt={lang === "ko" ? "프로젝트가 돌아가는 워크스테이션" : "A workstation running projects at VYV House"}
            caption={captions.workstation}
            sizes="(max-width: 700px) 100vw, 33vw"
          />
          <Photo
            src="/photos/house-demo-group.webp"
            alt={lang === "ko" ? "데모 이후 함께한 빌더들" : "Builders together after a demo at VYV House"}
            caption={captions.demo}
            sizes="(max-width: 700px) 100vw, 33vw"
          />
        </div>
        <DisplayWord>{marks.method}</DisplayWord>
      </section>
    </>
  );
}
