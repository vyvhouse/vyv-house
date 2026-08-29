import Image from "next/image";
import type { ReactNode } from "react";

export function Wordmark() {
  return (
    <span className="wordmark" aria-label="VYV House">
      vyv.house
    </span>
  );
}

export function DisplayWord({ children }: { children: ReactNode }) {
  return <h2 className="display-word">{children}</h2>;
}

type PlateProps = {
  src: string;
  alt: string;
  caption?: string;
  sizes?: string;
  priority?: boolean;
  ratio?: "cover" | "natural";
  width?: number;
  height?: number;
};

export function Plate({
  src,
  alt,
  caption,
  sizes = "(max-width: 700px) 100vw, 33vw",
  priority = false,
  ratio = "cover",
  width,
  height,
}: PlateProps) {
  return (
    <figure className="plate">
      <div className="plate-frame">
        {ratio === "natural" && width && height ? (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            priority={priority}
          />
        ) : (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
        )}
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function RemotePlate({
  src,
  alt,
  caption,
  href,
}: {
  src: string;
  alt: string;
  caption?: string;
  href?: string;
}) {
  const frame = (
    <div className="plate-frame">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );

  return (
    <figure className="plate">
      {href ? (
        <a href={href} target="_blank" rel="noreferrer">
          {frame}
        </a>
      ) : (
        frame
      )}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
