import { GoldDust } from "@/components/Ornaments";
import { HeroStage } from "@/components/HeroStage";
import { PhotoFrame, PhotoPlaceholder } from "@/components/PhotoFrame";
import { wedding } from "@/lib/wedding";
import { isoDate } from "@/lib/format";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink"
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

      {/* The illustrated stage stands in for a photograph until one is configured. */}
      {wedding.heroPhoto ? null : <HeroStage />}
      <GoldDust />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-24">
        <p className="eyebrow anim-rise" style={{ animationDelay: "300ms" }}>
          Are Getting Married
        </p>
        <h1
          id="hero-title"
          className="display anim-rise mt-5 text-[clamp(3rem,11vw,8.5rem)] text-ivory"
          style={{ animationDelay: "450ms" }}
        >
          {wedding.partnerOne}
          <span className="text-shimmer mx-3 italic sm:mx-5" aria-label="and">
            &amp;
          </span>
          <br className="sm:hidden" />
          {wedding.partnerTwo}
        </h1>
        <p
          className="anim-rise mt-6 text-sm tracking-[0.28em] text-ivory/85 uppercase sm:text-base"
          style={{ animationDelay: "650ms" }}
        >
          <time dateTime={isoDate(wedding.date)}>{wedding.dateShort}</time>
        </p>
        <div className="anim-rise mt-10 flex flex-wrap items-center gap-6" style={{ animationDelay: "850ms" }}>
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
