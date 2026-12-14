/**
 * PRADEEMONA — central wedding configuration.
 *
 * Every piece of wedding content lives here so it can be updated without
 * touching components. Anything set to `null` (or an empty array) is treated
 * as "not yet confirmed": the site hides it or shows a graceful
 * "details will be shared soon" state. Never put placeholder text such as
 * "[Add venue]" in these fields — leave them `null` until confirmed.
 */

export type Photo = {
  /** Path under /public (e.g. "/photos/hero.jpg") or an allowed remote URL. */
  src: string;
  /** Descriptive alt text. Use "" only for purely decorative images. */
  alt: string;
  /** Intrinsic pixel size — prevents layout shift. */
  width: number;
  height: number;
  /** CSS object-position focal point, e.g. "50% 30%". Defaults to centre. */
  focal?: string;
};

export type GalleryPhoto = Photo & {
  /** Optional category, e.g. "Our Moments", "Engagement", "Pre-wedding". */
  category?: string;
};

export type StoryMilestone = {
  title: string;
  /** Free-form date label, e.g. "June 2019". Optional. */
  dateLabel?: string | null;
  body?: string | null;
  photo?: Photo | null;
};

export type EventPlace = {
  name: string | null;
  address: string | null;
  /** A verified Google Maps (or other maps) URL. Never guess this. */
  mapsUrl: string | null;
  /**
   * What the embedded map should show: "lat,lng" coordinates (most precise) or a
   * place search such as "Temple name, Town, District". Only use verified locations.
   */
  mapEmbed: string | null;
};

export type WeddingConfig = {
  brand: string;
  tagline: string;
  supportingLine: string;
  couple: { partnerOne: string; partnerTwo: string };
  /** Public URL of the deployed site, used for social metadata. */
  siteUrl: string | null;
  event: {
    /** ISO date, YYYY-MM-DD. */
    date: string;
    /** 24h local time "HH:mm" (e.g. "09:30") once the Muhurtham is confirmed. */
    time: string | null;
    /** IANA time zone the event takes place in. */
    timeZone: string;
  };
  venue: EventPlace;
  reception: EventPlace & {
    date: string | null;
    time: string | null;
    /** Optional 24h end time "HH:mm". */
    endTime: string | null;
  };
  photos: {
    hero: Photo | null;
  };
  story: StoryMilestone[];
  gallery: GalleryPhoto[];
  /** Path to a licensed or user-provided audio file under /public. */
  audioSrc: string | null;
};

export const weddingConfig: WeddingConfig = {
  brand: "PRADEEMONA",
  tagline: "The Beginning of Forever",
  supportingLine: "Two hearts. One beautiful journey.",
  couple: {
    partnerOne: "Pradeep",
    partnerTwo: "Monisha",
  },
  siteUrl: null, // e.g. "https://pradeemona.com" once deployed.
  event: {
    date: "2027-02-12",
    time: "05:00", // Muhurtham, local time.
    timeZone: "Asia/Kolkata",
  },
  venue: {
    name: "Arulmigu Kasi Viswanathar Temple",
    address: "Thathaiyangarpet (Tha. Pettai)\nMusiri Taluk, Tiruchirappalli District\nTamil Nadu 621214",
    mapsUrl: "https://share.google/jwdgvcckGO26HkJvO",
    // Matches Google's listing "Kasi Vishwanathar temple" (plus code 4FC2+Q2J, Thathaiyangarpet 621214).
    mapEmbed: "Kasi Vishwanathar temple Thathaiyangarpet Musiri Tamil Nadu 621214",
  },
  reception: {
    date: "2027-02-12", // Same day as the wedding.
    time: "09:00",
    endTime: "12:00",
    name: "V.S. Natesanpillai Thirumanamandapam",
    address: "Thathaiyangarpet (Tha. Pettai)\nMusiri Taluk, Tiruchirappalli District\nTamil Nadu",
    mapsUrl: "https://maps.app.goo.gl/iWsz2nffba5fKy8L9",
    mapEmbed: "11.1251621,78.4518351", // From the Google Maps link above.
  },
  photos: {
    // Example once supplied:
    // hero: { src: "/photos/hero.jpg", alt: "Pradeep and Monisha smiling together", width: 2400, height: 1600, focal: "50% 35%" },
    hero: null,
  },
  // Example milestone:
  // { title: "Where it began", dateLabel: "2019", body: "…", photo: null }
  story: [],
  // Example photo:
  // { src: "/photos/gallery/01.jpg", alt: "…", width: 1600, height: 2000, category: "Engagement" }
  gallery: [],
  audioSrc: null, // e.g. "/audio/our-song.mp3" — licensed or your own recording only.
};
