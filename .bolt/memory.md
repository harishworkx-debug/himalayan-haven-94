# Project memory

## Product intent & audience

- **Gaurs Home Stay** — a homestay in Pandukeshwar, Uttarakhand, on the Badrinath Highway near GMVN.
- Single-page marketing website targeting pilgrims and Himalayan travellers visiting Badrinath, Hemkund Sahib, Valley of Flowers, and Pandukeshwar.
- Emphasis: clean rooms, mountain/balcony views, budget-friendly overnight stays, convenient highway location.

## Brand personality & voice

- Premium yet honest and welcoming; mountain-pilgrim hospitality.
- Never fabricate amenities, reviews, distances, prices, availability, or testimonials.
- Third-party-reported amenities (Wi-Fi, parking, security) flagged as "confirm with property."

## Visual design & UX direction

- Himalayan/nature aesthetic: dark forest-green footer, elegant typography, generous spacing.
- Full-screen hero carousel; parallax mountain section; editorial/masonry gallery with hover zoom + lightbox.
- Icon-based amenity grid (Lucide icons); smooth card hover transitions.
- Sticky transparent navbar that changes on scroll; mobile hamburger menu; floating call button on mobile.
- Scroll-triggered reveal animations (fade-in, slide-up); smooth-scroll single-page navigation (no routes).
- Fully responsive: desktop, laptop, tablet, mobile — no horizontal overflow, full-width CTAs on mobile.

## Decisions, constraints & rationale

- **Framework:** Vite + React; package manager is **bun** (bun lockfile present; npm resolution failed).
- **Single-page only:** no separate routes or router; nav links scroll to sections.
- **Images:** 10 photos in `src/assets/`; **direct ES module imports only** — no JSON arrays, no Base64, no external stock, no `images.json`/`gallery.json`.
- **Booking enquiry:** zod validation in `@/lib/booking-enquiry`; WhatsApp fallback to +91 94560 12937 with all form details pre-filled; explicitly states no reservation is confirmed until property replies.
- **Contact:** embedded Google Map via supplied maps URL; `tel:+919456012937` click-to-call; directions button.
- **Rating:** 4.9/5, 15 Google Reviews — displayed without invented quotes or names.
- **Nearby destinations:** Badrinath noted as ~45-min approximate reported drive (caveat: depends on road/weather); no invented distances/times for others.
- **Check-in/out:** 12:00 PM / 10:00 AM; flexible morning checkout reported but to be confirmed.
- **SEO:** Hotel/LocalBusiness structured data with verified info only; descriptive alt attributes; semantic HTML.

## Open questions & assumptions

- No backend exists; WhatsApp fallback assumed permanent (not a temporary placeholder).
- Seasonal amenity availability unknown — presented as "confirm with property" rather than guaranteed.
- Exact room prices and availability intentionally omitted; property must supply if needed later.
- `.bolt/prompt` is currently empty; all current context is inferred from this turn's request and implementation.