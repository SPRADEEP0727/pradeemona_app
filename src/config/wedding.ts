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
    /** Portrait-orientation photo of the couple, shown at the end of Our Story. */
    portrait: Photo | null;
  };
  story: StoryMilestone[];
  /** A line shown beside the couple portrait. */
  portraitQuote: string | null;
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
    portrait: {
      src: "/photos/couple%20portrait.png",
      alt: "Monisha smiling at the camera as Pradeep holds her close",
      width: 941,
      height: 1672,
      focal: "50% 25%",
    },
  },
  // Each milestone: { title, dateLabel?, body?, photo? }. Separate paragraphs in `body` with a blank line.
  story: [
    {
      title: "It Was Written Somewhere",
      body:
        "I never really believed in “Made for Each Other.”\n\n" +
        "I thought it was just something people said in movies and stories. I never imagined that one day, I would meet someone who would make me question everything I believed about love.",
    },
    {
      title: "A Match We Never Expected",
      body:
        "We met through matrimony. It was supposed to be the beginning of getting to know someone, a simple introduction between two people.\n\n" +
        "But somewhere between our first conversations and the moments that followed, something beautiful started happening.",
    },
    {
      title: "Strangers, Yet So Familiar",
      body:
        "We had only just met, but it never felt that way.\n\n" +
        "The comfort, the understanding, the conversations and the connection… everything felt so natural. It was almost as if we had known each other for years.\n\n" +
        "We didn’t feel like two strangers trying to build a relationship. We felt like two people who had somehow found their way back to each other.",
    },
    {
      title: "And Then, I Believed",
      body:
        "I never trusted the idea of “Made for Each Other” until I met you.\n\n" +
        "Now I understand. Sometimes love isn’t about knowing someone for a lifetime. It’s about meeting someone and feeling like your heart has known them forever.\n\n" +
        "Maybe we didn’t write the beginning of this story ourselves. But together, we’re going to write every chapter that comes next.",
    },
  ],
  portraitQuote:
    "Sometimes love isn’t about knowing someone for a lifetime. It’s about meeting someone and feeling like your heart has known them forever.",
  // Example photo:
  // { src: "/photos/gallery/01.jpg", alt: "…", width: 1600, height: 2000, category: "Engagement" }
  gallery: [],
  audioSrc: null, // e.g. "/audio/our-song.mp3" — licensed or your own recording only.
};
