import { PhotoFrame } from "@/components/PhotoFrame";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import type { StoryMilestone } from "@/config/wedding";
import { wedding } from "@/lib/wedding";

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
          intro={hasStory ? undefined : "Our story is still being written into these pages. The chapters will be shared here soon."}
        />

        <ol className="relative mt-20 sm:mt-28">
          {/* Timeline spine */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[0.3125rem] top-0 w-px bg-line md:left-1/2 md:-translate-x-1/2"
          />
          {hasStory
            ? wedding.story.map((m, i) => <Milestone key={`${m.title}-${i}`} milestone={m} index={i} />)
            : PENDING_CHAPTERS.map((title, i) => <Milestone key={title} milestone={{ title }} index={i} pending />)}
        </ol>
      </div>
    </section>
  );
}

function Milestone({ milestone, index, pending }: { milestone: StoryMilestone; index: number; pending?: boolean }) {
  const flip = index % 2 === 1;
  const chapter = `Chapter ${["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][index] ?? index + 1}`;

  return (
    <li className="relative pb-16 pl-10 last:pb-0 md:grid md:grid-cols-2 md:gap-20 md:pb-24 md:pl-0">
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 h-[0.6875rem] w-[0.6875rem] rotate-45 border border-gold bg-wine md:left-1/2 md:-translate-x-1/2"
      />
      <Reveal className={`${flip ? "md:col-start-2" : "md:text-right"}`}>
        <p className="eyebrow">{milestone.dateLabel || chapter}</p>
        <h3 className="display mt-4 text-3xl text-ivory sm:text-4xl">{milestone.title}</h3>
        {milestone.body ? (
          <p className="mt-5 text-muted">{milestone.body}</p>
        ) : pending ? (
          <p className="mt-5 text-sm italic text-rose">To be shared soon</p>
        ) : null}
      </Reveal>
      {milestone.photo ? (
        <Reveal
          delay={150}
          className={`mt-8 md:mt-0 ${flip ? "md:col-start-1 md:row-start-1" : ""}`}
        >
          <div className="overflow-hidden">
            <PhotoFrame photo={milestone.photo} sizes="(min-width: 768px) 40vw, 90vw" />
          </div>
        </Reveal>
      ) : null}
    </li>
  );
}
