type MediaProps = {
  label: string;
  src?: string;
  alt?: string;
  /** CSS aspect-ratio value, e.g. "4 / 3". Omit to fill the parent. */
  ratio?: string;
  mark?: string;
  veil?: boolean;
  objectPosition?: string;
  scale?: number;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Editorial media frame. Renders bespoke AI-generated studio imagery when `src` is provided,
 * or falls back to a neutral dark architectural plate when no image asset is assigned.
 */
export function Media({
  label,
  src,
  alt,
  ratio,
  mark,
  veil,
  objectPosition = "50% 50%",
  scale,
  priority = false,
  className,
  style,
}: MediaProps) {
  if (src) {
    return (
      <div
        className={`media media-photo${className ? ` ${className}` : ""}`}
        data-veil={veil ? "true" : undefined}
        style={ratio ? { aspectRatio: ratio, ...style } : style}
      >
        <img
          src={src}
          alt={alt ?? label}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          className="media-img"
          style={{
            objectPosition,
            transform: scale ? `scale(${scale})` : undefined,
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={`media${className ? ` ${className}` : ""}`}
      data-veil={veil ? "true" : undefined}
      style={ratio ? { aspectRatio: ratio, ...style } : style}
      role="img"
      aria-label={`Placeholder for: ${label}`}
    >
      {mark !== "" && <span className="media-mark" aria-hidden="true">{mark ?? "Garage 1992"}</span>}
      <span className="media-label" aria-hidden="true">{label}</span>
    </div>
  );
}
