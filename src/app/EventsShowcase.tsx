import type { ReactNode } from "react";
import { siteCopy, type Language } from "@/lib/i18n";
import { SectionMarker } from "@/components/home/Brand";

type Props = {
  eventsSlot: ReactNode;
  lang: Language;
  mode: "upcoming" | "past";
};

export function EventsShowcase({ eventsSlot, lang, mode }: Props) {
  const copy = siteCopy[lang].events;
  const isUpcoming = mode === "upcoming";

  return (
    <div>
      <div style={{ padding: "0 20px 40px" }}>
        <SectionMarker>EVENTS</SectionMarker>
        <p className="manna-caption" style={{ marginTop: "10px" }}>
          {isUpcoming
            ? lang === "ko" ? "예정된 이벤트 · LUMA 캘린더 연동" : "UPCOMING SESSIONS · LUMA SYNC"
            : lang === "ko" ? "지난 이벤트 · 기록과 아카이브" : "PAST SESSIONS · RUNTIME ARCHIVE"}
        </p>
      </div>

      <div
        style={{
          padding: "0 20px 40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        <p className="manna-intro-paragraph">
          {isUpcoming
            ? lang === "ko" ? "다음에는 무엇이 열릴까요." : "What is happening next."
            : lang === "ko" ? "함께했던 지난 시간들." : "What is already done."}
        </p>
        <p style={{ fontSize: "16px", lineHeight: "1.5", maxWidth: "48ch" }}>
          {isUpcoming ? copy.upcomingBody : copy.pastBody}
        </p>
      </div>

      <div style={{ borderTop: "1px solid var(--color-ink)" }}>
        {eventsSlot}
      </div>
    </div>
  );
}
