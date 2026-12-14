import { HeroArch } from "@/components/HeroArch";
import { GoldDust } from "@/components/Ornaments";
import { PhotoFrame, PhotoPlaceholder } from "@/components/PhotoFrame";
import { wedding } from "@/lib/wedding";
import { isoDate } from "@/lib/format";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink"
    >
      <div className="anim-settle absolute inset-0">
        {wedding.heroPhoto ? (
          <PhotoFrame photo={wedding.heroPhoto} fill priority sizes="100vw" />
        ) : (
          <PhotoPlaceholder bare />
        )}
      </div>

      {/* Contrast overlay: weighted to the lower edge so faces in the upper frame stay clear. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,13,16,0.55) 0%, rgba(16,13,16,0) 22%, rgba(16,13,16,0) 45%, rgba(33,16,22,0.78) 78%, #100d10 100%)",
        }}
      />

      <GoldDust />

      <div className="relative flex w-full flex-col items-center px-5 pb-12 pt-[calc(var(--nav-height)+1.5rem)] sm:px-8">
        {/* The arch frames the names; its size follows whichever of width or height is tighter. */}
        <div className="relative aspect-[260/330] w-[min(90vw,calc((100svh-var(--nav-height)-11rem)*0.788))]">
          <HeroArch />
          <div className="absolute inset-x-[12%] bottom-[4%] top-[30%] flex flex-col items-center justify-center text-center">
            <p className="eyebrow anim-rise" style={{ animationDelay: "300ms" }}>
              Are Getting Married
            </p>
            <h1
              id="hero-title"
              className="display anim-rise mt-5 text-[clamp(2.75rem,min(12vw,8svh),5.5rem)] text-ivory"
              style={{ animationDelay: "450ms" }}
            >
              {wedding.partnerOne}
              <span className="text-shimmer my-1 block text-[0.6em] italic" aria-label="and">
                &amp;
              </span>
              {wedding.partnerTwo}
            </h1>
            <p
              className="anim-rise mt-6 text-xs tracking-[0.28em] text-ivory/85 uppercase sm:text-sm"
              style={{ animationDelay: "650ms" }}
            >
              <time dateTime={isoDate(wedding.date)}>{wedding.dateShort}</time>
            </p>
          </div>
        </div>
        <div
          className="anim-rise mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          style={{ animationDelay: "850ms" }}
        >
          <a href="#countdown" className="btn">
            Save the Date
          </a>
          <a href="#wedding" className="btn-ghost">
            Explore the Invitation <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <a
        href="#countdown"
        aria-hidden="true"
        tabIndex={-1}
        className="anim-fade absolute bottom-8 right-8 hidden flex-col items-center gap-4 text-[0.625rem] tracking-[0.32em] text-muted uppercase transition-colors hover:text-gold sm:flex"
        style={{ animationDelay: "1400ms", writingMode: "vertical-rl" }}
      >
        Scroll
        <span className="scroll-cue" />
      </a>
    </section>
  );
}
