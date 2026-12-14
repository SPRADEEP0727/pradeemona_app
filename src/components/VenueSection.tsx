import { Reveal } from "@/components/Reveal";
import { wedding } from "@/lib/wedding";

type Place = { name: string | null; address: string | null; mapsUrl: string | null; mapEmbedUrl: string | null };

/** Venue and directions. Directions appear only for a configured, verified maps URL. */
export function VenueSection() {
  const ceremony = wedding.venue;
  const reception = wedding.reception;
  const hasCeremony = Boolean(ceremony.name || ceremony.address);
  const hasReception = Boolean(reception.name || reception.address || reception.mapsUrl);

  if (!hasCeremony && !hasReception) {
    return (
      <Reveal className="mt-20 text-center sm:mt-28">
        <section aria-labelledby="venue-title">
          <p className="eyebrow">Venue</p>
          <h3 id="venue-title" className="display mt-5 text-3xl text-ivory sm:text-4xl">
            Venue details coming soon
          </h3>
          <p className="mx-auto mt-5 max-w-md text-sm text-muted">
            The location and directions will appear here as soon as they are confirmed.
          </p>
        </section>
      </Reveal>
    );
  }

  return (
    <section aria-label="Venues" className="mt-20 sm:mt-28">
      <div className={`grid gap-16 text-center ${hasReception ? "md:grid-cols-2 md:gap-10" : ""}`}>
        <VenueCard id="venue-ceremony" label="Ceremony Venue" place={ceremony} />
        {hasReception ? (
          <VenueCard id="venue-reception" label="Reception Venue" place={reception} delay={150} />
        ) : null}
      </div>
    </section>
  );
}

function VenueCard({ id, label, place, delay }: { id: string; label: string; place: Place; delay?: number }) {
  const { name, address, mapsUrl, mapEmbedUrl } = place;
  return (
    <Reveal delay={delay} className="flex h-full flex-col items-center">
      <p className="eyebrow">{label}</p>
      <h3 id={id} className="display mt-5 text-3xl text-ivory sm:text-4xl">
        {name ?? "Details coming soon"}
      </h3>
      {address ? (
        <address className="mx-auto mt-5 max-w-md whitespace-pre-line not-italic text-muted">{address}</address>
      ) : null}
      {mapEmbedUrl ? (
        <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden border border-line bg-wine">
          <iframe
            src={mapEmbedUrl}
            title={`Map showing ${name ?? label.toLowerCase()}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map-embed absolute inset-0 h-full w-full border-0"
          />
        </div>
      ) : null}
      {mapsUrl ? (
        <div className="mt-auto pt-10">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn" aria-describedby={id}>
            Get Directions
            <span className="sr-only"> (opens in a new tab)</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      ) : null}
    </Reveal>
  );
}
