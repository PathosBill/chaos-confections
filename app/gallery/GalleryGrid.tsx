"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type Photo = {
  title: string;
  // path under /public
  src: string;
  // optional visible caption under the thumbnail and in the viewer
  caption?: string;
};

const panelColors = ["bg-yellow", "bg-cyan", "bg-red", "bg-blue"];

const defaultGridClass =
  "mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4";

export default function GalleryGrid({
  photos,
  gridClassName = defaultGridClass,
  shape = "round",
}: {
  photos: Photo[];
  gridClassName?: string;
  // "round" crops to a circle; "page" keeps a tall rectangle (magazine pages)
  shape?: "round" | "page";
}) {
  const [open, setOpen] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastThumb = useRef<HTMLButtonElement | null>(null);

  const count = photos.length;
  const prev = useCallback(
    () => setOpen((i) => (i === null ? i : (i - 1 + count) % count)),
    [count],
  );
  const next = useCallback(
    () => setOpen((i) => (i === null ? i : (i + 1) % count)),
    [count],
  );
  const close = useCallback(() => setOpen(null), []);

  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const thumb = lastThumb.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      thumb?.focus();
    };
  }, [isOpen, prev, next, close]);

  const photo = open === null ? null : photos[open];

  return (
    <>
      <div className={gridClassName}>
        {photos.map((p, i) => (
          <figure
            key={p.src}
            className={`panel halftone flex flex-col overflow-hidden ${panelColors[i % panelColors.length]}`}
          >
            <div className="p-3 sm:p-4">
              <button
                type="button"
                onClick={(e) => {
                  lastThumb.current = e.currentTarget;
                  setOpen(i);
                }}
                aria-label={`View larger: ${p.title}`}
                className={`group relative block w-full cursor-zoom-in overflow-hidden ${shape === "page" ? "aspect-[3/4]" : "aspect-square rounded-full"} border-4 border-ink bg-paper focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-ink`}
              >
                <Image
                  src={p.src}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className={`${shape === "page" ? "object-cover object-top" : "object-cover"} transition-transform duration-300 group-hover:scale-105`}
                />
              </button>
            </div>
            {p.caption && (
              <figcaption className="px-3 pb-3 text-center sm:px-4 sm:pb-4">
                <span className="inline-block border-2 border-ink bg-paper px-2 py-1 font-display text-xs leading-tight tracking-wide text-ink sm:text-sm">
                  {p.caption}
                </span>
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {photo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${open! + 1} of ${count}: ${photo.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm"
          onClick={close}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const start = touchStartX.current;
            touchStartX.current = null;
            if (start === null) return;
            const dx = e.changedTouches[0].clientX - start;
            if (dx > 50) prev();
            else if (dx < -50) next();
          }}
        >
          <div
            className="relative flex w-full max-w-2xl items-center gap-3 sm:gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute -left-1 top-1/2 z-10 flex h-11 w-11 shrink-0 -translate-y-1/2 items-center justify-center rounded-full border-4 border-ink bg-cyan font-display text-3xl leading-none text-ink shadow-[3px_3px_0_var(--ink)] sm:static sm:h-14 sm:w-14 sm:translate-y-0"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5 8 12l7 7" /></svg>
            </button>

            <figure
              className={`panel halftone relative w-full p-3 sm:p-4 ${panelColors[open! % panelColors.length]}`}
            >
              <div className="relative h-[55vh] max-h-[520px] w-full border-4 border-ink bg-paper">
                <Image
                  key={photo.src}
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(min-width: 768px) 640px, 90vw"
                  className="object-contain"
                  priority
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-3">
                <span className="caption font-display text-sm tracking-wide sm:text-base">
                  {open! + 1} / {count}
                </span>
                {photo.caption && (
                  <span className="border-2 border-ink bg-paper px-2 py-1 text-right font-display text-sm leading-tight tracking-wide text-ink sm:text-base">
                    {photo.caption}
                  </span>
                )}
              </figcaption>

              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute -right-3 -top-3 flex h-11 w-11 items-center justify-center rounded-full border-4 border-ink bg-yellow font-display text-2xl leading-none text-ink shadow-[3px_3px_0_var(--ink)]"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </figure>

            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute -right-1 top-1/2 z-10 flex h-11 w-11 shrink-0 -translate-y-1/2 items-center justify-center rounded-full border-4 border-ink bg-cyan font-display text-3xl leading-none text-ink shadow-[3px_3px_0_var(--ink)] sm:static sm:h-14 sm:w-14 sm:translate-y-0"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
