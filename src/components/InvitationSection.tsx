import { AddToCalendar } from "@/components/AddToCalendar";
import { EventDetails, type DetailRow } from "@/components/EventDetails";
import { Corners, Flourish, Mandala } from "@/components/Ornaments";
import { Reveal } from "@/components/Reveal";
import { VenueSection } from "@/components/VenueSection";
import { isoDate } from "@/lib/format";
import { wedding } from "@/lib/wedding";

export function InvitationSection() {
  const ceremony: DetailRow[] = [
    { label: "Date", value: wedding.dateLong },
    {
      label: "Muhurtham",
      value: wedding.timeLabel ? `${wedding.timeLabel} · ${wedding.timeZoneLabel}` : null,
    },
    { label: "Venue", value: wedding.venue.name },
  ];

  const r = wedding.reception;
  const reception: DetailRow[] = [
    { label: "Date", value: r.dateLabel, optional: true },
    { label: "Time", value: r.timeLabel, optional: true },
    { label: "Venue", value: r.name, optional: true },
    { label: "Address", value: r.address, optional: true },
  ];

  return (
    <section id="wedding" aria-labelledby="wedding-title" className="bg-ink px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <article
            className="relative overflow-hidden border border-line px-6 py-16 text-center sm:px-16 sm:py-24"
            style={{
              backgroundImage: "radial-gradient(80% 60% at 50% 0%, rgba(58,17,29,0.55), transparent 70%)",
            }}
          >
            {/* Fine double frame, traditional-meets-modern */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-2 border border-line sm:inset-3" />
            <Corners className="m-4 sm:m-6" />
            <Mandala className="absolute left-1/2 top-[22%] w-[34rem] max-w-[140%] -translate-x-1/2 opacity-[0.06] sm:top-[14%]" />
            <div className="relative">
              <Flourish className="mx-auto" />
              <p className="eyebrow mt-8">The Wedding</p>
              <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                With joy in our hearts, we invite you to celebrate the wedding of
              </p>
              <h2 id="wedding-title" className="display mt-8 text-5xl text-ivory sm:text-7xl">
                {wedding.partnerOne}
                <span className="text-shimmer my-2 block text-3xl italic sm:text-4xl">&amp;</span>
                {wedding.partnerTwo}
              </h2>
              <Flourish className="mx-auto mt-10" />
              <p className="mt-10 text-sm tracking-[0.3em] text-ivory uppercase">
                <time dateTime={isoDate(wedding.date)}>{wedding.dateLong}</time>
              </p>

              <div className="mx-auto mt-14 max-w-md text-left">
                <h3 className="eyebrow text-center">Ceremony</h3>
                <EventDetails rows={ceremony} />
              </div>

              {wedding.hasReception ? (
                <div className="mx-auto mt-14 max-w-md text-left">
                  <h3 className="eyebrow text-center">Reception</h3>
                  <EventDetails rows={reception} />
                </div>
              ) : null}

              <div className="mt-14 flex justify-center">
                <AddToCalendar />
              </div>
            </div>
          </article>
        </Reveal>

        <VenueSection />
      </div>
    </section>
  );
}
