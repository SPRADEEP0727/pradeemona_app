import { Flourish } from "@/components/Ornaments";
import { PhotoFrame } from "@/components/PhotoFrame";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import type { StoryMilestone } from "@/config/wedding";
import { wedding } from "@/lib/wedding";
import { isoDate } from "@/lib/format";

/** Chapter headings shown until the couple's own story is added to the config. */
const PENDING_CHAPTERS = ["Where it began", "A journey together", "The moments we treasure", "Forever starts here"];

export function OurStorySection() {
  const hasStory = wedding.story.length > 0;

  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="bg-wine px-5 py-24 sm:px-8 sm:py-36"
      style={{ backgroundImage: "linear-gradient(180deg, #100d10 0%, #211016 18%, #211016 82%, #100d10 100%)" }}
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="story-title"
          eyebrow="Our Story"
          title="Two hearts, one journey"
          intro={
            hasStory
              ? undefined
              : "Our story is still being written into these pages. The chapters will be shared here soon."
          }
        />

        <ol className="relative mt-20 sm:mt-28">
          {hasStory
            ? wedding.story.map((m, i) => <Milestone key={`${m.title}-${i}`} milestone={m} index={i} />)
            : PENDING_CHAPTERS.map((title, i) => <Milestone key={title} milestone={{ title }} index={i} pending />)}
        </ol>

        {hasStory ? (
          <Reveal className="relative text-center">
            {/* Final stretch of the route, arriving at the destination pin. */}
            <span
              aria-hidden="true"
              className="mx-auto hidden h-20 w-px md:block"
              style={{
                backgroundImage: "linear-gradient(var(--gold) 50%, transparent 0)",
                backgroundSize: "1px 8px",
                opacity: 0.6,
              }}
            />
            <DestinationPin />
            {wedding.portraitPhoto ? (
              <PortraitFeature />
            ) : (
              <>
                <p className="display mt-6 text-3xl italic text-ivory sm:text-5xl">Our Forever Begins</p>
                <p className="eyebrow mt-6">
                  <time dateTime={isoDate(wedding.date)}>{wedding.dateDotted}</time>
                </p>
              </>
            )}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

/**
 * One stretch of the winding route. Each stretch leaves and rejoins the centre line
 * (desktop) or the left rail (mobile), swinging into the empty side, so consecutive
 * stretches meet with matching tangents and read as one continuous road.
 */
function RouteSegment({ flip }: { flip: boolean }) {
  const stroke = {
    fill: "none",
    stroke: "var(--gold)",
    strokeOpacity: 0.6,
    strokeWidth: 1.25,
    strokeDasharray: "2 7",
    strokeLinecap: "round" as const,
    vectorEffect: "non-scaling-stroke" as const,
  };
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 hidden h-full w-full overflow-visible md:block"
      >
        <path d={flip ? "M50 0 C8 22 8 78 50 100" : "M50 0 C92 22 92 78 50 100"} {...stroke} />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 28 100"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 top-0 h-full w-7 overflow-visible md:hidden"
      >
        <path d={flip ? "M14 0 C1 25 1 75 14 100" : "M14 0 C27 25 27 75 14 100"} {...stroke} />
      </svg>
    </>
  );
}

function Waypoint() {
  return (
    <span
      aria-hidden="true"
      className="absolute left-[14px] top-1 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full border border-gold/60 bg-wine md:left-1/2"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
    </span>
  );
}

/** Editorial spread at the end of the route: a tall portrait beside the couple's names and a line from their story. */
function PortraitFeature() {
  return (
    <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 items-center gap-14 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-20">
      <div className="relative mx-auto w-[min(78vw,22rem)]">
        {/* Offset gold outline behind the print */}
        <span aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 border border-gold/50" />
        <div className="relative aspect-[9/14] overflow-hidden bg-wine shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)]">
          <PhotoFrame photo={wedding.portraitPhoto} fill sizes="(min-width: 768px) 352px, 78vw" />
        </div>
      </div>

      <div className="text-center md:text-left">
        <p className="eyebrow">The Couple</p>
        <p className="display mt-5 text-5xl text-ivory sm:text-6xl">
          {wedding.partnerOne}
          <span className="text-shimmer mx-3 italic">&amp;</span>
          <br />
          {wedding.partnerTwo}
        </p>
        <Flourish className="mt-8 md:ml-0 mx-auto" />
        {wedding.portraitQuote ? (
          <blockquote className="display mt-8 max-w-md text-xl italic leading-relaxed text-ivory/85 max-md:mx-auto sm:text-2xl">
            &ldquo;{wedding.portraitQuote}&rdquo;
          </blockquote>
        ) : null}
        <p className="display mt-10 text-3xl italic text-gold sm:text-4xl">Our Forever Begins</p>
        <p className="eyebrow mt-4 text-muted">
          <time dateTime={isoDate(wedding.date)}>{wedding.dateDotted}</time>
        </p>
      </div>
    </div>
  );
}

function DestinationPin() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 32" className="mx-auto h-9 w-7 text-gold">
      <path
        d="M12 1C6 1 1.5 5.4 1.5 11.2 1.5 19 12 31 12 31s10.5-12 10.5-19.8C22.5 5.4 18 1 12 1Z"
        fill="var(--wine)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M12 15.6c-.2-.2-3.6-2.6-3.6-4.8 0-1.2.9-2 2-2 .7 0 1.3.4 1.6.9.3-.5.9-.9 1.6-.9 1.1 0 2 .8 2 2 0 2.2-3.4 4.6-3.6 4.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Milestone({ milestone, index, pending }: { milestone: StoryMilestone; index: number; pending?: boolean }) {
  const flip = index % 2 === 1;
  const paragraphs = milestone.body?.split(/\n\s*\n/).filter((p) => p.trim()) ?? [];

  return (
    <li className="relative pb-16 pl-12 md:grid md:grid-cols-2 md:gap-24 md:pb-28 md:pl-0">
      <RouteSegment flip={flip} />
      <Waypoint />
      <Reveal className={`relative ${flip ? "md:col-start-2" : "md:text-right"}`}>
        {milestone.dateLabel ? <p className="eyebrow mb-4">{milestone.dateLabel}</p> : null}
        <h3 className="display text-3xl text-ivory sm:text-4xl">{milestone.title}</h3>
        {paragraphs.length ? (
          <div className="mt-5 space-y-4 text-muted">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        ) : pending ? (
          <p className="mt-5 text-sm italic text-rose">To be shared soon</p>
        ) : null}
      </Reveal>
      {milestone.photo ? (
        <Reveal delay={150} className={`relative mt-8 md:mt-0 ${flip ? "md:col-start-1 md:row-start-1" : ""}`}>
          <div className="overflow-hidden">
            <PhotoFrame photo={milestone.photo} sizes="(min-width: 768px) 40vw, 90vw" />
          </div>
        </Reveal>
      ) : null}
    </li>
  );
}
