"use client";

import Image from "next/image";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { useMemo } from "react";
import type { AlbumPhoto } from "@/data/album";
import type { Language } from "@/lib/i18n";

const monthFormatters = {
  en: new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }),
  ko: new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", timeZone: "UTC" }),
};

const shortMonthFormatters = {
  en: new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }),
  ko: new Intl.DateTimeFormat("ko-KR", { year: "2-digit", month: "short", timeZone: "UTC" }),
};

const dateFormatters = {
  en: new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" }),
  ko: new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "UTC" }),
};

type Props = {
  photos: AlbumPhoto[];
  lang: Language;
  loading?: boolean;
};

export function AlbumArchive({ photos, lang, loading = false }: Props) {
  const groups = useMemo(() => {
    const map = new Map<string, AlbumPhoto[]>();
    for (const photo of photos) {
      const month = photo.capturedAt.slice(0, 7);
      const list = map.get(month);
      if (list) {
        list.push(photo);
      } else {
        map.set(month, [photo]);
      }
    }
    return [...map.entries()];
  }, [photos]);

  const monthKeys = useMemo(() => ["all", ...groups.map(([month]) => month)] as const, [groups]);

  const [selectedMonth, setSelectedMonth] = useQueryState(
    "month",
    parseAsStringLiteral(monthKeys)
      .withDefault("all")
      .withOptions({ history: "replace", clearOnDefault: true }),
  );

  const visibleGroups = useMemo(
    () => (selectedMonth === "all" ? groups : groups.filter(([month]) => month === selectedMonth)),
    [groups, selectedMonth],
  );

  const copy =
    lang === "ko"
      ? {
          all: "전체",
          filterLabel: "월별 필터",
          open: "크게 보기",
          loading: "앨범 불러오는 중",
          emptyTitle: "아직 등록된 사진이 없습니다",
          emptyBody: "하우스의 기록이 추가되면 이곳에 시간순으로 표시됩니다.",
          reset: "전체 보기",
        }
      : {
          all: "All",
          filterLabel: "Filter album by month",
          open: "Open image",
          loading: "Loading album",
          emptyTitle: "No photographs yet",
          emptyBody: "Captured moments from the house will appear here in chronological order.",
          reset: "Show all months",
        };

  if (loading) {
    return (
      <div className="album-archive">
        <div
          className="album-month album-skeleton-grid"
          role="status"
          aria-busy="true"
          aria-label={copy.loading}
        >
          <div className="album-grid">
            <div className="album-skeleton-tile" aria-hidden="true" />
            <div className="album-skeleton-tile" aria-hidden="true" />
            <div className="album-skeleton-tile" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  if (groups.length === 0) {
    return (
      <div className="album-archive">
        <div className="album-empty-state">
          <ImageOff size={28} aria-hidden="true" />
          <span>ARCHIVE_000</span>
          <h2>{copy.emptyTitle}</h2>
          <p>{copy.emptyBody}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="album-archive">
      {groups.length > 1 ? (
        <div className="album-filter-wrap">
          <div className="album-filter-bar" role="tablist" aria-label={copy.filterLabel}>
            <button
              type="button"
              role="tab"
              aria-selected={selectedMonth === "all"}
              className={selectedMonth === "all" ? "is-active" : undefined}
              onClick={() => void setSelectedMonth("all")}
            >
              <span>{copy.all}</span>
              <span className="album-filter-count">{photos.length}</span>
            </button>
            {groups.map(([month, items]) => {
              const active = selectedMonth === month;
              return (
                <button
                  key={month}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={active ? "is-active" : undefined}
                  onClick={() => void setSelectedMonth(month)}
                >
                  <span>{shortMonthFormatters[lang].format(new Date(`${month}-01T00:00:00Z`))}</span>
                  <span className="album-filter-count">{items.length}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {visibleGroups.map(([month, monthPhotos], groupIndex) => (
        <section className="album-month" key={month} aria-labelledby={`month-${month}`}>
          <header>
            <span>{String(groupIndex + 1).padStart(2, "0")}</span>
            <h2 id={`month-${month}`}>{monthFormatters[lang].format(new Date(`${month}-01T00:00:00Z`))}</h2>
            <span>{monthPhotos.length.toString().padStart(2, "0")} IMAGES</span>
          </header>
          <div className="album-grid">
            {monthPhotos.map((photo, index) => (
              <figure className={photo.width / photo.height > 1.25 ? "is-landscape" : undefined} key={photo.id}>
                <a
                  href={photo.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${copy.open}, ${dateFormatters[lang].format(new Date(photo.capturedAt))}`}
                >
                  <Image
                    src={photo.src}
                    alt=""
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 700px) 45vw, (max-width: 1100px) 50vw, 33vw"
                    loading={groupIndex === 0 && index < 4 ? "eager" : "lazy"}
                  />
                  <ArrowUpRight size={14} />
                </a>
                <figcaption>
                  <span>{dateFormatters[lang].format(new Date(photo.capturedAt))}</span>
                  <span>{photo.id.replace("img_", "FRAME ")}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
