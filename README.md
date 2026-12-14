# PRADEEMONA — Pradeep & Monisha

A cinematic, mobile-first wedding countdown site for **12 February 2027**.
Built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build && npm start
```

## Updating wedding details

All content lives in **`src/config/wedding.ts`**. Leave anything unconfirmed as `null`. The site then
shows "Details will be shared soon" or hides the field. Never put bracketed placeholder text there.

| Field | Effect when set |
| --- | --- |
| `event.time` (`"HH:mm"`) | Shows the Muhurtham time; countdown and calendar use the exact time instead of the start of the day |
| `event.timeZone` | IANA zone for the countdown (default `Asia/Kolkata`) |
| `venue.name` / `venue.address` | Shown in the invitation and venue sections; added to calendar events |
| `venue.mapsUrl` | Shows the **Get Directions** button. Use a verified link only |
| `reception.*` | Shows the reception block |
| `photos.hero` | Replaces the abstract hero backdrop with your portrait |
| `story` | Replaces the "to be shared soon" chapters |
| `gallery` | Shows the photo grid + lightbox (category filters appear when 2+ categories exist) |
| `audioSrc` | Shows the music toggle (never autoplays). Licensed or own audio only |
| `siteUrl` | Used for social-sharing metadata and the share link |

Put images in `public/photos/` and audio in `public/audio/`. Always give each photo its real `width`/`height`
(this prevents layout shift), descriptive `alt` text, and an optional `focal` point such as `"50% 30%"`.

## Structure

- `src/config/wedding.ts`: the single source of wedding content
- `src/lib/`: date/time-zone maths, derived wedding data, calendar (.ics / Google) helpers
- `src/components/`: one component per section (`HeroSection`, `WeddingCountdown`, `OurStorySection`,
  `InvitationSection`, `VenueSection`, `PhotoGallery`, `GalleryLightbox`, `MusicToggle`, `ShareWedding`, …)
- `src/app/globals.css`: design tokens (colours, fonts, motion) and shared utilities
