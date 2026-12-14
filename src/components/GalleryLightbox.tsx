"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryPhoto } from "@/config/wedding";

type GalleryLightboxProps = {
  photos: GalleryPhoto[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

export function GalleryLightbox({ photos, index, onIndexChange, onClose }: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = photos[index];
  const count = photos.length;

  const prev = () => onIndexChange((index - 1 + count) % count);
  const next = () => onIndexChange((index + 1) % count);

  // Keep latest handlers for the keydown listener without re-binding every render.
  const handlers = useRef({ prev, next, onClose });
  useEffect(() => {
    handlers.current = { prev, next, onClose };
  });

  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handlers.current.onClose();
      } else if (e.key === "ArrowLeft") {
        handlers.current.prev();
      } else if (e.key === "ArrowRight") {
        handlers.current.next();
      } else if (e.key === "Tab") {
        // Trap focus within the dialog.
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled])");
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!photo) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="anim-fade fixed inset-0 z-[70] flex flex-col bg-ink/97"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between px-5 py-3 sm:px-8">
        <p className="text-xs tracking-[0.24em] text-muted" aria-live="polite">
          {index + 1} / {count}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="btn-ghost" aria-label="Close photo viewer">
          Close <span aria-hidden="true" className="text-lg leading-none">×</span>
        </button>
      </div>

      <div
        className="relative min-h-0 flex-1"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="100vw"
          className="anim-fade object-contain p-2 sm:p-10"
        />
      </div>

      {photo.alt ? <p className="px-5 pb-2 text-center text-sm text-muted">{photo.alt}</p> : null}

      {count > 1 ? (
        <div className="flex items-center justify-center gap-10 px-5 pb-6 pt-2">
          <button type="button" onClick={prev} className="btn-ghost" aria-label="Previous photo">
            <span aria-hidden="true">←</span> Prev
          </button>
          <button type="button" onClick={next} className="btn-ghost" aria-label="Next photo">
            Next <span aria-hidden="true">→</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
