import { Reveal } from "@/components/Reveal";
import { wedding } from "@/lib/wedding";

/** Venue and directions. Directions appear only for a configured, verified maps URL. */
export function VenueSection() {
  const { name, address, mapsUrl } = wedding.venue;
  const hasVenue = Boolean(name || address);

  return (
    <Reveal className="mt-20 text-center sm:mt-28">
      <section aria-labelledby="venue-title">
        <p className="eyebrow">Venue</p>
        <h3 id="venue-title" className="display mt-5 text-3xl text-ivory sm:text-4xl">
          {name ?? "Venue details coming soon"}
        </h3>
        {address ? (
          <address className="mx-auto mt-5 max-w-md whitespace-pre-line not-italic text-muted">{address}</address>
        ) : null}
        {!hasVenue ? (
          <p className="mx-auto mt-5 max-w-md text-sm text-muted">
            The location and directions will appear here as soon as they are confirmed.
          </p>
        ) : null}
        {mapsUrl ? (
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn mt-10">
            Get Directions
            <span className="sr-only"> (opens in a new tab)</span>
            <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </section>
    </Reveal>
  );
}
