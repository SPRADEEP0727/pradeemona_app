import { Corners, Flourish } from "@/components/Ornaments";
import { Reveal } from "@/components/Reveal";
import { WeddingCountdown } from "@/components/WeddingCountdown";
import { wedding } from "@/lib/wedding";

export function CountdownSection() {
  return (
    <section id="countdown" aria-labelledby="countdown-title" className="grain bg-ink px-5 py-24 sm:px-8 sm:py-32"
      style={{ backgroundImage: "radial-gradient(60% 50% at 50% 55%, rgba(213,180,126,0.07), transparent 70%)" }}>
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="eyebrow">Save the Date</p>
          <h2 id="countdown-title" className="display mt-5 text-3xl text-ivory sm:text-5xl">
            Counting every moment until <span className="italic">{wedding.dateShort}</span>
          </h2>
          <Flourish className="mx-auto mt-7" />
        </Reveal>
        <Reveal delay={200} className="relative mt-12 px-3 py-6 sm:mt-16 sm:px-8 sm:py-10">
          <Corners />
          <div className="border-y border-line">
            <WeddingCountdown />
          </div>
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
