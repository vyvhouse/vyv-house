import type { ReactNode } from "react";

export function Wordmark() {
  return <span className="wordmark">vyv.house</span>;
}

/**
 * The largest type on the page. Anchors a section the way a chapter title
 * anchors a spread — wayfinding without navigation chrome.
 */
export function Marker({
  children,
  id,
  className,
  level = 2,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  level?: 1 | 2;
}) {
  const Tag = level === 1 ? "h1" : "h2";
  return (
    <Tag id={id} className={className ? `marker ${className}` : "marker"}>
      {children}
    </Tag>
  );
}
