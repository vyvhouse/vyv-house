import Image from "next/image";

type PhotoProps = {
  src: string;
  alt: string;
  caption?: string;
  videoSrc?: string;
  priority?: boolean;
  sizes?: string;
  width?: number;
  height?: number;
};

export function Photo({
  src,
  alt,
  caption,
  videoSrc,
  priority,
  sizes = "(max-width: 700px) 100vw, 33vw",
  width,
  height,
}: PhotoProps) {
  return (
    <figure className="photo">
      <div
        className={videoSrc ? "photo-frame has-video" : "photo-frame"}
        style={videoSrc ? { "--poster": `url(${src})` } as React.CSSProperties : undefined}
      >
        {videoSrc ? (
          <video autoPlay muted loop playsInline poster={src} aria-hidden={alt ? undefined : true}>
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : width && height ? (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            priority={priority}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
        )}
      </div>
      {caption ? <figcaption className="caption">{caption}</figcaption> : null}
    </figure>
  );
}

export function DisplayWord({ children }: { children: React.ReactNode }) {
  return <p className="display-word">{children}</p>;
}
