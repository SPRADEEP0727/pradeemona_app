"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import type { GalleryPhoto } from "@/config/wedding";

const ALL = "All";

export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const categories = useMemo(() => {
    const set = new Set(photos.map((p) => p.category).filter((c): c is string => Boolean(c)));
    return set.size > 1 ? [ALL, ...set] : [];
  }, [photos]);

  const [category, setCategory] = useState(ALL);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visible = category === ALL ? photos : photos.filter((p) => p.category === category);

  const close = () => {
    const idx = openIndex;
    setOpenIndex(null);
    if (idx !== null) triggerRefs.current[idx]?.focus();
  };

  return (
    <>
      {categories.length > 0 ? (
        <div role="group" aria-label="Filter photos" className="mb-12 flex flex-wrap justify-center gap-x-8 gap-y-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`btn-ghost ${category === c ? "!text-gold" : ""}`}
            >
              {c}
            </button>
          ))}
        </div>
      ) : null}

      <ul className="columns-2 gap-3 sm:gap-5 lg:columns-3">
        {visible.map((photo, i) => (
          <li key={photo.src} className="mb-3 break-inside-avoid sm:mb-5">
            <button
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              type="button"
              onClick={() => setOpenIndex(i)}
              className="group relative block w-full overflow-hidden"
              aria-label={`Open photo: ${photo.alt || `photo ${i + 1}`}`}
            >
              <Image
                src={photo.src}
                alt=""
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-[1400ms] ease-film group-hover:scale-[1.03]"
                style={{ objectPosition: photo.focal ?? "50% 50%" }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/15"
              />
            </button>
          </li>
        ))}
      </ul>

      {openIndex !== null ? (
        <GalleryLightbox photos={visible} index={openIndex} onIndexChange={setOpenIndex} onClose={close} />
      ) : null}
    </>
  );
}
