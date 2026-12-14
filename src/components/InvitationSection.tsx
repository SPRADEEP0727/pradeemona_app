import { AddToCalendar } from "@/components/AddToCalendar";
import { EventDetails, type DetailRow } from "@/components/EventDetails";
import { Reveal } from "@/components/Reveal";
import { VenueSection } from "@/components/VenueSection";
import { isoDate } from "@/lib/format";
import { wedding } from "@/lib/wedding";

export function InvitationSection() {
  const ceremony: DetailRow[] = [
    { label: "Date", value: wedding.dateLong },
    { label: "Muhurtham", value: wedding.timeLabel ? `${wedding.timeLabel} · ${wedding.timeZoneLabel}` : null },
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
    <section
      id="wedding"
      aria-labelledby="wedding-title"
      className="bg-ink px-5 py-24 sm:px-8 sm:py-36"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <article className="relative border border-line px-6 py-16 text-center sm:px-16 sm:py-24">
            {/* Fine double frame, traditional-meets-modern */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-2 border border-line sm:inset-3" />
            <Ornament />
            <p className="eyebrow mt-8">The Wedding</p>
            <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              With joy in our hearts, we invite you to celebrate the wedding of
            </p>
            <h2 id="wedding-title" className="display mt-8 text-5xl text-ivory sm:text-7xl">
              {wedding.partnerOne}
              <span className="my-2 block text-3xl italic text-gold sm:text-4xl">&amp;</span>
              {wedding.partnerTwo}
            </h2>
            <div className="hairline mx-auto mt-10 w-24" aria-hidden="true" />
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
          </article>
        </Reveal>

        <VenueSection />
      </div>
    </section>
  );
}

function Ornament() {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 20" className="mx-auto h-5 w-28 text-gold" fill="none" stroke="currentColor" strokeWidth="0.8">
      <path d="M0 10h44M76 10h44" />
      <path d="M60 3l7 7-7 7-7-7z" />
      <circle cx="48" cy="10" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="72" cy="10" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}
