import { Flourish, Mandala } from "@/components/Ornaments";
import { Reveal } from "@/components/Reveal";
import { ShareWedding } from "@/components/ShareWedding";
import { isoDate } from "@/lib/format";
import { wedding } from "@/lib/wedding";

export function ClosingSection() {
  return (
    <section
      aria-labelledby="closing-title"
      className="grain relative overflow-hidden px-5 py-28 text-center sm:px-8 sm:py-40"
      style={{
        backgroundImage:
          "radial-gradient(70% 60% at 50% 45%, rgba(58,17,29,0.9), transparent 75%), linear-gradient(180deg, #100d10 0%, #211016 50%, #100d10 100%)",
      }}
    >
      <Mandala className="anim-spin-slow absolute left-1/2 top-1/2 -z-10 -ml-[19rem] -mt-[19rem] h-[38rem] w-[38rem] opacity-[0.08]" />
      <Reveal>
        <h2 id="closing-title" className="display text-4xl italic text-ivory sm:text-6xl md:text-7xl">
          {wedding.tagline}
        </h2>
      </Reveal>
      <Reveal delay={150}>
        <Flourish className="mx-auto mt-12" />
        <p className="wordmark mt-12 text-[clamp(1.5rem,6vw,3rem)] text-gold">{wedding.brand}</p>
        <p className="display mt-6 text-xl text-ivory/90 sm:text-2xl">{wedding.coupleNames}</p>
        <p className="mt-3 text-sm tracking-[0.3em] text-muted">
          <time dateTime={isoDate(wedding.date)}>{wedding.dateDotted}</time>
        </p>
        <p className="mx-auto mt-8 max-w-sm text-sm italic text-rose">{wedding.supportingLine}</p>
      </Reveal>
      <Reveal delay={300} className="mt-14">
        <ShareWedding />
      </Reveal>
    </section>
  );
}
