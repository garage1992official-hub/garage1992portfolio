"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Film, Pause, Play, X, ZoomIn, ZoomOut } from "lucide-react";
import type { BuildMediaItem } from "@/lib/content";

export function BuildGalleryLightbox({
  title,
  items,
}: {
  title: string;
  items: BuildMediaItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const lastButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (openIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenIndex(null);
        setZoomed(false);
        lastButtonRef.current?.focus();
      } else if (e.key === "ArrowRight") {
        setZoomed(false);
        setOpenIndex((idx) => (idx === null ? null : (idx + 1) % items.length));
      } else if (e.key === "ArrowLeft") {
        setZoomed(false);
        setOpenIndex((idx) =>
          idx === null ? null : (idx - 1 + items.length) % items.length,
        );
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [openIndex, items.length]);

  const active = openIndex !== null ? items[openIndex] : null;

  return (
    <>
      <div className="editorial-gallery" aria-label={`${title} gallery`}>
        {items.map((item, index) => {
          // Alternating 2-up portrait pair and 1-up widescreen plate cadence
          const isWide = index % 3 === 0;
          return (
            <button
              key={`${item.caption}-${index}`}
              type="button"
              className={`gallery-plate${isWide ? " is-wide" : ""}`}
              onClick={(e) => {
                lastButtonRef.current = e.currentTarget;
                setZoomed(false);
                setOpenIndex(index);
              }}
              aria-label={`Open image ${index + 1} of ${items.length}: ${item.caption}`}
            >
              <div className="gallery-plate-media">
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  style={{
                    objectPosition: item.objectPosition ?? "50% 50%",
                    transformOrigin: item.objectPosition ?? "50% 50%",
                    transform: item.scale ? `scale(${item.scale})` : undefined,
                  }}
                />
                <span className="gallery-plate-expand" aria-hidden="true">
                  <Expand size={13} strokeWidth={1.6} />
                  <span>Inspect</span>
                </span>
              </div>
              <span className="gallery-plate-meta">
                <span className="fine">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <span className="gallery-plate-caption">{item.caption}</span>
              </span>
            </button>
          );
        })}
      </div>

      {active !== null && openIndex !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery viewer`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setOpenIndex(null);
              setZoomed(false);
              lastButtonRef.current?.focus();
            }
          }}
        >
          <div className="lightbox-topbar">
            <div className="lightbox-counter">
              <span className="pill-badge">
                {String(openIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <span className="fine">{title}</span>
            </div>

            <div className="lightbox-actions">
              <button
                type="button"
                className="lightbox-btn"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Reset zoom" : "Zoom image"}
              >
                {zoomed ? (
                  <ZoomOut size={15} strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <ZoomIn size={15} strokeWidth={1.6} aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                className="lightbox-btn"
                onClick={() => {
                  setOpenIndex(null);
                  setZoomed(false);
                  lastButtonRef.current?.focus();
                }}
                aria-label="Close gallery viewer"
              >
                <X size={16} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lightbox-stage">
            <button
              type="button"
              className="lightbox-nav prev"
              onClick={() => {
                setZoomed(false);
                setOpenIndex((openIndex - 1 + items.length) % items.length);
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <figure className="lightbox-figure" data-zoomed={zoomed ? "true" : undefined}>
              <div className="lightbox-img-wrap">
                <img
                  src={active.src}
                  alt={active.caption}
                  style={{
                    objectPosition: active.objectPosition ?? "50% 50%",
                    transformOrigin: active.objectPosition ?? "50% 50%",
                    transform: `scale(${(active.scale ?? 1) * (zoomed ? 1.35 : 1)})`,
                  }}
                />
              </div>
              <figcaption>{active.caption}</figcaption>
            </figure>

            <button
              type="button"
              className="lightbox-nav next"
              onClick={() => {
                setZoomed(false);
                setOpenIndex((openIndex + 1) % items.length);
              }}
              aria-label="Next image"
            >
              <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {items.length > 1 && (
            <div className="lightbox-thumbs" role="group" aria-label="Select gallery frame">
              {items.map((item, idx) => (
                <button
                  key={`${item.caption}-thumb-${idx}`}
                  type="button"
                  className="lightbox-thumb"
                  data-active={idx === openIndex ? "true" : undefined}
                  onClick={() => {
                    setZoomed(false);
                    setOpenIndex(idx);
                  }}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img
                    src={item.src}
                    alt=""
                    style={{
                      objectPosition: item.objectPosition ?? "50% 50%",
                      transformOrigin: item.objectPosition ?? "50% 50%",
                      transform: item.scale ? `scale(${item.scale})` : undefined,
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}

export function BuildMotionStudyButton({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: BuildMediaItem[];
}) {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [frame, setFrame] = useState(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      } else if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !playing || items.length < 2) return;
    const timer = window.setInterval(() => {
      setFrame((f) => (f + 1) % items.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [open, playing, items.length]);

  const current = items[frame] ?? items[0];

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="btn-motion-study"
        aria-label={`Play #${id} / ${title} motion study`}
        onClick={() => {
          setFrame(0);
          setPlaying(true);
          setOpen(true);
        }}
      >
        <Film size={14} strokeWidth={1.6} aria-hidden="true" />
        <span>Play Motion Study</span>
      </button>

      {open && current && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`#${id} ${title} motion study`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setOpen(false);
              triggerRef.current?.focus();
            }
          }}
        >
          <div className="lightbox-topbar">
            <div className="lightbox-counter">
              <span className="pill-badge">#{id}</span>
              <span className="fine">{title} · Motion Study</span>
            </div>
            <div className="lightbox-actions">
              <button
                type="button"
                className="lightbox-btn"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause motion study" : "Play motion study"}
              >
                {playing ? (
                  <Pause size={15} strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <Play size={15} strokeWidth={1.6} aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                className="lightbox-btn"
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Close motion study"
              >
                <X size={16} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="motion-study-stage">
            <div className="motion-study-frame" key={`${frame}-${playing}`}>
              <img
                src={current.src}
                alt={current.caption}
                className={playing ? "is-panning" : undefined}
                style={{
                  objectPosition: current.objectPosition ?? "50% 50%",
                }}
              />
            </div>
            <div className="motion-study-bar">
              <p className="motion-study-caption">{current.caption}</p>
              <div className="motion-study-dots" role="group" aria-label="Motion study frames">
                {items.map((item, idx) => (
                  <button
                    key={item.caption}
                    type="button"
                    aria-label={`Jump to frame ${idx + 1}`}
                    data-active={idx === frame ? "true" : undefined}
                    onClick={() => setFrame(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
