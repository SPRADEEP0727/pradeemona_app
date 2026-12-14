"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding";

/** Shares via the Web Share API, falling back to copying the link. */
export function ShareWedding() {
  const [status, setStatus] = useState<"" | "copied" | "error">("");
  const resetRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (resetRef.current) clearTimeout(resetRef.current);
  }, []);

  const flash = (s: "copied" | "error") => {
    setStatus(s);
    if (resetRef.current) clearTimeout(resetRef.current);
    resetRef.current = setTimeout(() => setStatus(""), 3000);
  };

  const share = async () => {
    const url = wedding.siteUrl ?? window.location.href.split("#")[0];
    const data = {
      title: `${wedding.brand} — ${wedding.coupleNames}`,
      text: `${wedding.coupleNames} are getting married on ${wedding.dateShort}.`,
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      flash("copied");
    } catch {
      flash("error");
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <button type="button" onClick={share} className="btn">
        Share Our Wedding
      </button>
      <p role="status" className="min-h-5 text-xs tracking-[0.2em] text-muted uppercase">
        {status === "copied" ? "Link copied" : status === "error" ? "Couldn't copy — please copy the address bar link" : ""}
      </p>
    </div>
  );
}
