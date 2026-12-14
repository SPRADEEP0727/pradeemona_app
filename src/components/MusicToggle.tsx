"use client";

import { useEffect, useRef, useState } from "react";

/** Discreet play/pause control. Never autoplays; playback starts only on a user click. */
export function MusicToggle({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onError = () => setFailed(true);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);
    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="none" />
      {failed ? null : (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? "Pause music" : "Play music"}
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-ink/80 text-gold backdrop-blur-sm transition-colors duration-500 hover:border-gold sm:bottom-8 sm:right-8"
        >
          <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-[2px] bg-current transition-[height] duration-500"
                style={{ height: playing ? `${[60, 100, 75][i]}%` : "25%" }}
              />
            ))}
          </span>
        </button>
      )}
    </>
  );
}
