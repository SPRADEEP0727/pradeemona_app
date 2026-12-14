# PRADEEMONA --- Claude Code Build Brief

## Project goal

Build a premium, cinematic, mobile-first wedding countdown website for
**Pradeep & Monisha**, branded as **PRADEEMONA**.

-   Wedding date: **12 February 2027**
-   Primary purpose: create an elegant digital wedding experience that
    guests can open, explore, and share.
-   Visual direction: luxury editorial wedding film --- deep burgundy,
    near-black, champagne gold, warm ivory, cinematic photography,
    refined typography, and restrained motion.
-   The site must feel bespoke and polished, not like a generic wedding
    template.

## Instructions for Claude Code

1.  Inspect the existing repository before making changes. Identify the
    framework, package manager, current routes, styling system, and
    available assets.
2.  Preserve existing project conventions. Do not replace the project or
    introduce a new framework unnecessarily.
3.  If the repository is empty, use **Next.js App Router, TypeScript,
    and Tailwind CSS** as the default foundation.
4.  Implement the complete experience, not just a static mockup. Ensure
    every visible control works.
5.  Use reusable components, clean TypeScript, accessible markup, and
    responsive layouts.
6.  Do not invent personal details, venue addresses, event times, family
    names, or story milestones. Use clearly labelled editable
    placeholders where information has not been supplied.
7.  Do not use copyrighted songs or scrape images. Use user-provided
    assets when available. Until then, use tasteful, replaceable image
    placeholders or properly licensed image assets.
8.  Do not make up a Google Maps destination. Keep the map/directions
    action hidden or clearly marked as pending until a real venue
    address or map URL is configured.
9.  After implementation, run the available lint, type-check, and build
    commands. Fix errors and report what remains incomplete.

## Brand and art direction

### Brand

-   Wordmark: `PRADEEMONA`
-   Couple names: `Pradeep & Monisha`
-   Wedding date: `12 · 02 · 2027`
-   Suggested tagline: `The Beginning of Forever`
-   Optional supporting line: `Two hearts. One beautiful journey.`

### Colour palette

Use CSS variables/design tokens so colours can be adjusted centrally.

-   Deep burgundy: `#3A111D`
-   Dark wine: `#211016`
-   Near-black: `#100D10`
-   Champagne gold: `#D5B47E`
-   Warm ivory: `#F3E9DD`
-   Muted rose: `#A98280`
-   Secondary text: `#B9AAA2`

Gold should be an accent, not a dominant fill. Avoid excessive
gradients, bright saturated colours, thick borders, glassmorphism, and
overuse of shadows.

### Typography

Use an elegant editorial serif for headlines and names, paired with a
clean sans-serif for body copy.

Suggested pairing: - `Cormorant Garamond` for display headings and
names. - `Inter` for body text, labels, and controls.

Use responsive type scales, generous line height, and intentional letter
spacing. Avoid using too many font weights.

### Photography

Photography is the emotional centre of the website.

-   Prioritize large, high-quality couple portraits.
-   Use dark, warm, cinematic colour grading without making faces or
    skin tones look unnatural.
-   Use image overlays only when needed for readable text.
-   Use `object-fit: cover` and carefully chosen focal positions.
-   Keep image paths and focal positions easy to replace.
-   Never generate or alter the couple's real faces. Use supplied photos
    as-is unless the owners explicitly provide edited versions.

## Experience and page structure

Build this as one polished scrolling experience with clear navigation
and anchor links. A separate route for a full-screen invitation is
optional only if it improves the experience.

### 1. Opening / welcome screen

Create a memorable opening moment.

-   Full viewport, dark burgundy/near-black background.
-   Small eyebrow: `A CELEBRATION OF LOVE`
-   Main wordmark: `PRADEEMONA`
-   Couple names: `Pradeep & Monisha`
-   Date: `12 · 02 · 2027`
-   Primary action: `Enter Our Wedding`
-   Subtle fade/clip reveal for the wordmark.
-   Optional soft film-grain texture, used very lightly.
-   Opening should be skippable and must not block access to the
    content.
-   Do not autoplay audio. Browsers commonly block autoplay; music must
    start only after a user action.

### 2. Hero section

-   Full-width, cinematic couple photograph.
-   Strong but restrained overlay for text contrast.
-   Display `Pradeep & Monisha`.
-   Supporting copy: `ARE GETTING MARRIED`.
-   Date: `12 February 2027`.
-   CTA: `Save the Date` or `Explore the Invitation`.
-   Use a subtle image zoom or parallax effect that respects
    reduced-motion settings.
-   Keep the hero readable on small screens and avoid placing text over
    faces.

### 3. Live countdown

Display a live countdown to **12 February 2027**.

-   Units: days, hours, minutes, seconds.
-   Update once per second.
-   Use the event's configured local timezone. Default to `Asia/Kolkata`
    because the wedding is planned in India, but make this a single
    editable configuration value.
-   Treat the target as the start of the wedding date in the configured
    timezone unless an exact ceremony time is supplied.
-   Avoid hardcoding a countdown number in the UI.
-   At or after the target, show a celebratory message such as
    `Today, our forever begins` or `The celebration has begun`.
-   Use accessible labels for each unit; do not rely on numbers alone.
-   Ensure the timer cleans up its interval when the component unmounts.

### 4. Our story

Create an elegant editorial timeline.

Suggested editable milestones: - `Where it began` -
`A journey together` - `The moments we treasure` - `Forever starts here`

These are placeholder headings only. Do not invent dates or personal
anecdotes. If the couple's story has not been provided, show a tasteful
prompt/placeholder state that is easy to replace.

### 5. Wedding invitation and event details

Create a formal invitation section with a refined,
traditional-meets-modern layout.

Editable fields: - Wedding date: `12 February 2027` - Ceremony /
Muhurtham time: `[Add time]` - Ceremony venue: `[Add venue name]` -
Venue address: `[Add full address]` - Reception date/time:
`[Add details if applicable]` - Reception venue:
`[Add venue if applicable]`

Do not display bracketed placeholder text to visitors in the final
public experience. Use a graceful `Details will be shared soon` state
for missing information, or hide optional fields until configured.

Include a `Add to Calendar` action once the event date/time and timezone
are configured. If the exact time is unknown, create an all-day calendar
event or omit the action rather than inventing a time.

### 6. Venue and directions

-   Show venue name, full address, and event details only when supplied.
-   Add a `Get Directions` link only when a verified Google Maps URL or
    address is configured.
-   Open external map links safely in a new tab.
-   If venue details are missing, show a minimal
    `Venue details coming soon` message.
-   Do not embed a map with a guessed location.

### 7. Photo gallery

-   Elegant grid or masonry-inspired layout with consistent spacing.
-   Categories may include `Our Moments`, `Engagement`, and
    `Pre-wedding` only if those assets exist.
-   Tap/click an image to open an accessible lightbox.
-   Lightbox must support close button, Escape key, previous/next
    controls, and sensible focus handling.
-   Prevent layout shift by setting image aspect ratios or dimensions.
-   Use optimized responsive images.

### 8. Music control

-   Include a discreet play/pause control only if a licensed or
    user-provided audio file is available.
-   Never autoplay.
-   Show clear playing/paused state and accessible button labels.
-   If no audio asset is supplied, omit the control rather than showing
    a broken player.

### 9. Closing section

-   Return to the burgundy/near-black visual language.
-   Main line: `The Beginning of Forever`.
-   Wordmark: `PRADEEMONA`.
-   Couple names and date.
-   Optional share action using the Web Share API, with a copy-link
    fallback.
-   Footer should be minimal.

## Navigation

Use a minimal sticky or overlay navigation with anchor links: - Home -
Our Story - The Wedding - Gallery

On mobile, use a compact menu with an accessible open/close button.
Navigation should not cover important content. Smooth scrolling is
welcome, but must respect `prefers-reduced-motion`.

## Motion and interaction principles

Motion should feel like a film title sequence: slow, elegant, and
purposeful.

Good choices: - Fade and slight vertical reveal for section headings. -
Gentle image scale on hero entrance. - Small stagger between wordmark
and supporting text. - Subtle scroll-triggered reveals. - Smooth
countdown digit transitions.

Avoid: - Constant floating particles. - Excessive parallax. - Large
cursor effects. - Long loading animations. - Motion that delays access
to content. - Animations that cause layout shifts or make mobile
scrolling feel heavy.

Use CSS transitions and the animation library already present in the
repository. If no animation library exists, prefer CSS and the Web
Animations API only where appropriate. Do not add GSAP or Framer Motion
automatically; add a dependency only if the project genuinely benefits
from it.

Respect `prefers-reduced-motion: reduce` throughout.

## Technical requirements

-   Responsive from small mobile screens to large desktop displays.
-   Mobile-first layout and touch-friendly controls.
-   Semantic HTML landmarks and heading hierarchy.
-   Keyboard-accessible navigation, buttons, gallery, and lightbox.
-   Visible focus states.
-   Sufficient colour contrast.
-   Descriptive alt text for meaningful photos; decorative imagery
    should use empty alt text.
-   Optimize images and avoid shipping unnecessarily large assets.
-   Lazy-load below-the-fold images.
-   Avoid unnecessary client-side JavaScript.
-   Add page metadata: title `PRADEEMONA — Pradeep & Monisha`,
    description, theme colour, and social sharing metadata.
-   Add a suitable favicon/brand mark if assets allow.
-   No broken links, dead buttons, console errors, or horizontal
    overflow.
-   Do not expose private data or add analytics/tracking without
    explicit configuration.

## Content configuration

Keep wedding details in one central typed configuration file so the
couple can update information without searching through components.

Suggested structure:

``` ts
export const weddingConfig = {
  brand: "PRADEEMONA",
  couple: {
    partnerOne: "Pradeep",
    partnerTwo: "Monisha",
  },
  event: {
    date: "2027-02-12",
    time: null, // Add exact local ceremony time when confirmed.
    timeZone: "Asia/Kolkata",
  },
  venue: {
    name: null,
    address: null,
    mapsUrl: null,
  },
  reception: {
    date: null,
    time: null,
    venue: null,
    address: null,
    mapsUrl: null,
  },
  story: [],
  gallery: [],
  audioSrc: null,
};
```

Adapt the types and file location to the existing project. Validate
date/time parsing and handle missing optional data safely.

## Suggested component architecture

Adapt names to the existing repository, but aim for small reusable
components:

-   `SiteNavigation`
-   `WelcomeIntro`
-   `HeroSection`
-   `WeddingCountdown`
-   `OurStorySection`
-   `InvitationSection`
-   `EventDetails`
-   `VenueSection`
-   `PhotoGallery`
-   `GalleryLightbox`
-   `MusicToggle` (only when audio exists)
-   `ShareWedding`
-   `SiteFooter`

Keep content and configuration separate from presentation.

## Suggested implementation sequence

### Phase 1 --- Inspect and prepare

-   Inspect repository and assets.
-   Identify framework and package manager.
-   Create or refine design tokens and global styles.
-   Establish central wedding configuration.

### Phase 2 --- Core experience

-   Build navigation and welcome intro.
-   Build hero section.
-   Implement timezone-aware live countdown.
-   Build responsive page structure.

### Phase 3 --- Wedding content

-   Build story timeline.
-   Build invitation and event details.
-   Build venue section with conditional directions.
-   Build gallery and accessible lightbox.

### Phase 4 --- Polish

-   Add subtle transitions and scroll reveals.
-   Add optional music only if a real audio file exists.
-   Add share and calendar functionality where valid.
-   Optimize images, typography, and mobile layout.

### Phase 5 --- Quality checks

-   Run lint, type-check, and production build.
-   Test at approximately 360px, 390px, 768px, 1024px, and 1440px
    widths.
-   Test countdown around date boundaries and timezone handling.
-   Test keyboard-only navigation and reduced-motion mode.
-   Test missing venue, story, gallery, and audio data.
-   Fix overflow, layout shift, broken links, and console errors.

## Acceptance criteria

The work is complete when:

-   The site clearly communicates PRADEEMONA, Pradeep & Monisha, and 12
    February 2027.
-   The countdown updates live and uses the configured timezone.
-   The design feels premium, cinematic, coherent, and uncluttered.
-   All sections are responsive and work on mobile.
-   Every visible control performs its stated action.
-   Missing personal details are handled gracefully without fabricated
    information.
-   Gallery interactions are keyboard accessible.
-   Audio never autoplays.
-   Reduced-motion preferences are respected.
-   Lint, type-check, and production build pass, or any pre-existing
    failures are clearly documented.

## Final instruction to Claude Code

First inspect the repository and summarize the implementation approach
in a few bullets. Then build the complete website in the existing
project. Make sensible visual decisions without asking about every small
detail, but do not invent missing wedding information. Use placeholders
internally and graceful empty states publicly. Finish by running checks
and reporting:

1.  What you built.
2.  Files/components created or changed.
3.  Commands run and their results.
4.  Assets or wedding details still needed from Pradeep and Monisha.
