import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
};

export function SectionHeading({ id, eyebrow, title, intro, align = "center" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <header className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <Reveal delay={120}>
        <h2 id={id} className="display mt-5 text-4xl text-ivory sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </Reveal>
      <Reveal delay={240}>
        <div className={`hairline mt-8 w-24 ${centered ? "mx-auto" : ""}`} aria-hidden="true" />
        {intro ? <p className="mt-8 text-base text-muted sm:text-lg">{intro}</p> : null}
      </Reveal>
    </header>
  );
}
