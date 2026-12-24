---
project: deeperlife-columbia
type: changelog
status: active
last_updated: 2026-12-23
tags: [project/deeperlife-columbia]
---

# Changelog

Reconstructed from `git log`. The repository's visible history currently contains a single commit — earlier history is not available in this clone (likely squashed or the repo was reinitialized).

- **7853c4a** — Fix Events structured data: valid ISO `startDate`, image, description, and offers fields in the Events JSON-LD, improving SEO/rich-result eligibility for event listings.

## This change

- Form spam protection: honeypot, 10 sends per minute per visitor, 30 emailed entries a day with one pause notice, link spam saved but not emailed.

- Every public form entry is also emailed to the church inbox through the `FORM_MAIL` Cloudflare email binding (`src/lib/mail.ts`). Email Routing and Email Sending are enabled for deeperlifecolumbia.org. See [[Features]].

- Visit form at the top of `/contact`: saved as a `messages` row with category `visit`; shown as "Visit" in admin. See [[Features]].

- Docs: removed the remaining stale Supabase descriptions from [[Architecture]], [[Database]], [[Security]], [[Project]], [[Features]], [[Decisions]] and [[Tasks]]. They now describe Neon/Drizzle, the bcrypt + JWT cookie auth, `requireAdmin()` as the authorization boundary (no RLS), Vercel Blob uploads, and the env vars in `.env.example`. Supabase is mentioned only as migration history. Flagged in [[Security]]: `CRON_SECRET` is only enforced when set.

- [[Backend]]: removed stale Supabase references; now describes the Neon/Drizzle data layer and the bcrypt + JWT cookie admin auth. Other notes ([[Architecture]], [[Database]], [[Security]], [[Project]], [[Features]], [[Decisions]], [[Tasks]]) still mention Supabase and are not yet updated.

- Devotional cron (`/api/cron/sync-devotional`): DCLM fetch now has a 15s per-attempt timeout and up to 3 attempts (2s/4s backoff) on network errors, timeouts, 5xx and 429; other 4xx fail immediately. The three categories now sync in parallel and the route sets `maxDuration = 60`. See [[Backend]].

- Added an Obsidian-compatible documentation knowledge base under `docs/obsidian/` (this file included), plus the `obsidian-sync` skill and `/sync-docs` command for keeping it current. No application code changed.

- `/events` now hides the "Learn More" button and video player when an event has no link/video (needed for the Oct 22–25, 2026 Seniors' Retreat and Men's Conference, whose flyers live in `public/images/events/`).

- Seniors' Retreat 2026 and Men's Conference 2026 are now defined in `src/lib/featured-events.ts` and shown on `/events` and the home page regardless of the Neon `events` table (flyers in `public/images/events/`). Events JSON-LD now uses each event's venue and absolute flyer URLs; RSVP only stores a real UUID `event_id`.
- Fixed home-page scroll flicker: header no longer changes height on scroll (it caused layout shift around the 12px threshold) and the grain overlay no longer uses mix-blend-mode.
- Home page now shows up to three upcoming events as cards (was one).
- Added `/prayer` and `/resources` pages (nav + sitemap), and a Global DCLM Programs section on `/events`.

- Events: removed the RSVP "Save Your Spot" block from `/events` and added short write-ups (`description`). Upcoming events now drop off automatically once they end (`src/lib/event-dates.ts`, using start/end datetimes or the display date text) and are sorted soonest-first; `/` and `/events` revalidate hourly. The home page features the next event in a large card with later events as smaller cards.

## Related

[[Project]] · [[Decisions]]
