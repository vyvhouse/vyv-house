import { FlaskConical, House, MessagesSquare, Rocket, Users } from "lucide-react";
import type { Language } from "@/lib/i18n";

const principles = [
  { text: "live close to the work", ko: "작업 가까이에서 살아갑니다", Icon: House },
  { text: "ship more than you explain", ko: "설명보다 더 많이 세상에 내놓습니다", Icon: Rocket },
  { text: "share context before you share opinions", ko: "의견보다 맥락을 먼저 나눕니다", Icon: MessagesSquare },
  { text: "prototype in public, refine in private", ko: "공개적으로 실험하고, 조용히 다듬습니다", Icon: FlaskConical },
  { text: "make the room smarter than the individual", ko: "개인보다 더 똑똑한 공간을 만듭니다", Icon: Users },
] as const;

export function HousePrinciples({ lang }: { lang: Language }) {
  return (
    <section className="section" aria-label="VYV House principles">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-kicker">House protocol</p>
          <h2>{lang === "ko" ? "다섯 가지 기본값" : "Five house defaults"}</h2>
        </div>
        <ol className="service-grid">
          {principles.map((principle, index) => (
            <li key={principle.text}>
              <principle.Icon className="service-icon" strokeWidth={1.5} color="#6f6759" />
              <span className="principle-index">{String(index + 1).padStart(2, "0")}</span>
              <p className="principle-title">{principle.text}</p>
              {lang === "ko" ? <p>{principle.ko}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
