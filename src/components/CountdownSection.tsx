import { Reveal } from "@/components/Reveal";
import { WeddingCountdown } from "@/components/WeddingCountdown";
import { wedding } from "@/lib/wedding";

export function CountdownSection() {
  return (
    <section id="countdown" aria-labelledby="countdown-title" className="grain bg-ink px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="eyebrow">Save the Date</p>
          <h2 id="countdown-title" className="display mt-5 text-3xl text-ivory sm:text-5xl">
            Counting every moment until <span className="italic">{wedding.dateShort}</span>
          </h2>
        </Reveal>
        <Reveal delay={200} className="mt-14 border-y border-line sm:mt-20">
          <WeddingCountdown />
        </Reveal>
        <Reveal delay={300}>
          <p className="mt-8 text-center text-xs tracking-[0.2em] text-muted uppercase">
            {wedding.timeLabel ? `${wedding.dateLong} · ${wedding.timeLabel}` : wedding.dateLong} · {wedding.timeZoneLabel}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
