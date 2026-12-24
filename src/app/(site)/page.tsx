import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta, websiteLd } from "@/lib/seo";
import Link from "next/link";
import {
  getChurchData,
  getMinistriesData,
  getTodayDevotional,
  getGalleryImages,
} from "@/lib/data";
import Reveal from "@/components/Reveal";
import { StaggerGrid, StaggerItem } from "@/components/StaggerGrid";
import Hero from "@/components/Hero";
import Lightbox from "@/components/Lightbox";
import MagneticLink from "@/components/MagneticLink";

export const metadata: Metadata = pageMeta({
  title: "Deeper Life Bible Church, Columbia MD",
  absoluteTitle: true,
  description:
    "A Bible church in Columbia, Maryland welcoming all nations for Christ-centered worship and undiluted Bible teaching. Sunday worship at 9:30 AM.",
  path: "/",
});

// Re-render hourly so the featured event moves on once it has ended.
export const revalidate = 3600;

export default async function Home() {
  const CHURCH = await getChurchData();
  const MINISTRIES = await getMinistriesData();
  const [nextEvent, ...laterEvents] = CHURCH.upcomingEvents.slice(0, 3);
  const devotionalResult = await getTodayDevotional("Adult");
  const galleryImages = (await getGalleryImages()).slice(0, 6);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${CHURCH.address.line1}, ${CHURCH.address.line2} ${CHURCH.address.line3}`,
  )}`;

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <Hero
        services={CHURCH.services}
        venue={`${CHURCH.address.line1}, Columbia`}
        directionsUrl={directionsUrl}
      />

      {/* First visit */}
      <section className="border-y border-[#e9e2d6] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-serif text-3xl font-bold text-indigo-950 sm:text-4xl">
            Your first Sunday
          </h2>
          <p className="mt-2 text-slate-600">Three things newcomers usually ask.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              ["What happens?", "A time of prayer, worship in song, and a Bible-based message."],
              ["What do I wear?", "Come as you are. We care that you\u2019re there, not what you have on."],
              ["What about my kids?", "Families worship together, and our Children\u2019s Ministry team helps kids feel welcome."],
            ].map(([q, a]) => (
              <div key={q} className="border-t-[3px] border-indigo-950 pt-4">
                <h3 className="font-serif text-xl font-bold text-indigo-950">{q}</h3>
                <p className="mt-2 text-slate-600">{a}</p>
              </div>
            ))}
          </div>
          <Link href="/what-to-expect" className="mt-8 inline-block font-semibold text-indigo-700">
            More about your first visit →
          </Link>
        </div>
      </section>

      {/* Weekly times */}
      <section className="bg-[#fbf7f0]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-serif text-3xl font-bold text-indigo-950 sm:text-4xl">Every week</h2>
          <ul className="mt-6">
            {CHURCH.services.map((s) => (
              <li
                key={s.name}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e9e2d6] py-5"
              >
                <span className="font-serif text-lg font-bold text-indigo-950 sm:w-1/2">{s.name}</span>
                <span className="text-slate-700">{s.time}</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    s.mode === "In Person"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-indigo-100 text-indigo-800"
                  }`}
                >
                  {s.mode}
                </span>
              </li>
            ))}
          </ul>
          <Link href="/join-online" className="mt-6 inline-block font-semibold text-indigo-700">
            Join a Zoom meeting →
          </Link>
        </div>
      </section>

      {/* Today's Devotional */}
      {devotionalResult && (
        <section className="bg-indigo-950 text-white">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-200">
                Today&apos;s Word
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {devotionalResult.devotional.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl italic leading-7 text-indigo-100">
                {devotionalResult.devotional.keyVerse.split("\n")[0]}
              </p>
              <Link
                href="/devotional"
                className="mt-7 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-indigo-900 transition-all hover:scale-105 hover:bg-indigo-100"
              >
                Read Today&apos;s Devotional →
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* Welcome */}
      <section className="bg-gradient-to-br from-amber-50 via-white to-indigo-50">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-28 lg:grid-cols-2 lg:items-center">
          <Reveal direction="left">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
                Welcome Home
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-indigo-950 sm:text-4xl">
                {CHURCH.name}
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-700">
                {CHURCH.description[0]}
              </p>
              <a
                href="/about"
                className="mt-8 inline-block rounded-full bg-indigo-900 px-7 py-3 text-base font-semibold text-white transition-all hover:scale-105 hover:bg-indigo-800"
              >
                Learn More About Us
              </a>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.15}>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <Lightbox src={CHURCH.pastorAndWifePhoto} alt={CHURCH.pastor}>
                <Image
                  src={CHURCH.pastorAndWifePhoto}
                  alt={CHURCH.pastor}
                  width={900}
                  height={700}
                  className="h-auto w-full object-cover"
                />
              </Lightbox>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Global Reach */}
      <section className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-200">
              Part of a Global Family
            </p>
            <h2 className="mx-auto mt-3 max-w-3xl font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              One Ministry, Reaching the Whole World
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-indigo-100">
              {CHURCH.history}
            </p>
          </Reveal>
          <StaggerGrid className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-3">
            <StaggerItem>
              <div className="rounded-2xl bg-white/10 p-7 backdrop-blur transition-transform duration-300 hover:-translate-y-1">
                <p className="text-4xl font-extrabold text-amber-300">1973</p>
                <p className="mt-3 text-sm text-indigo-100">
                  Founded in Lagos, Nigeria — starting with just 15 members
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-2xl bg-white/10 p-7 backdrop-blur transition-transform duration-300 hover:-translate-y-1">
                <p className="text-4xl font-extrabold text-amber-300">90+</p>
                <p className="mt-3 text-sm text-indigo-100">
                  Branches across the United States, including here in
                  Columbia
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-2xl bg-white/10 p-7 backdrop-blur transition-transform duration-300 hover:-translate-y-1">
                <p className="text-4xl font-extrabold text-amber-300">4</p>
                <p className="mt-3 text-sm text-indigo-100">
                  Continents reached — Africa, Europe, Asia, and the Americas
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Upcoming Events: the next event gets the large card, the rest are smaller */}
      {nextEvent && (
        <section className="bg-gradient-to-br from-amber-50 via-white to-indigo-50">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <Reveal>
              <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-700">
                Coming Up Next
              </p>
              <h2 className="mt-2 text-center font-serif text-3xl font-bold tracking-tight text-indigo-950 sm:text-4xl">
                Upcoming Events
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-center">
              <Reveal direction="left">
                {nextEvent.flyer && (
                  <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
                    <Lightbox src={nextEvent.flyer} alt={nextEvent.title}>
                      <Image
                        src={nextEvent.flyer}
                        alt={nextEvent.title}
                        width={900}
                        height={1200}
                        className="h-auto w-full"
                      />
                    </Lightbox>
                  </div>
                )}
              </Reveal>
              <Reveal direction="right" delay={0.15}>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
                    {[nextEvent.date, nextEvent.time].filter(Boolean).join(" · ")}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-bold tracking-tight text-indigo-950 sm:text-4xl">
                    {nextEvent.title}
                  </h3>
                  {nextEvent.subtitle && (
                    <p className="mt-3 text-lg text-slate-700">
                      {nextEvent.subtitle}
                    </p>
                  )}
                  {nextEvent.description && (
                    <p className="mt-4 leading-7 text-slate-600">
                      {nextEvent.description}
                    </p>
                  )}
                  {nextEvent.venue && (
                    <p className="mt-4 text-sm font-medium text-slate-600">
                      {nextEvent.venue}
                    </p>
                  )}
                  <a
                    href="/events"
                    className="mt-8 inline-block rounded-full bg-indigo-900 px-7 py-3 text-base font-semibold text-white transition-all hover:scale-105 hover:bg-indigo-800"
                  >
                    See Upcoming Program
                  </a>
                </div>
              </Reveal>
            </div>

            {laterEvents.length > 0 && (
              <>
                <h3 className="mt-20 text-center text-xl font-bold text-indigo-950">
                  Also Coming Up
                </h3>
                <StaggerGrid
                  className={`mx-auto mt-8 grid gap-6 ${
                    laterEvents.length === 1
                      ? "max-w-xs"
                      : "max-w-2xl sm:grid-cols-2"
                  }`}
                >
                  {laterEvents.map((event) => (
                    <StaggerItem key={event.id}>
                      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
                        {event.flyer && (
                          <Lightbox src={event.flyer} alt={event.title}>
                            <Image
                              src={event.flyer}
                              alt={event.title}
                              width={600}
                              height={800}
                              className="h-auto w-full"
                            />
                          </Lightbox>
                        )}
                        <div className="p-5">
                          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                            {event.date}
                          </p>
                          <h4 className="mt-1 text-lg font-bold text-indigo-950">
                            {event.title}
                          </h4>
                          {event.subtitle && (
                            <p className="mt-1 text-sm text-slate-600">
                              {event.subtitle}
                            </p>
                          )}
                          {event.description && (
                            <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                              {event.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </>
            )}
          </div>
        </section>
      )}

      {/* Ministries */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
          <Reveal>
            <h2 className="text-center font-serif text-3xl font-bold tracking-tight text-indigo-950 sm:text-4xl">
              Ministries
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-lg text-slate-600">
              There&apos;s a place for everyone to grow and serve.
            </p>
          </Reveal>
          <StaggerGrid className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MINISTRIES.slice(0, 3).map((m) => (
              <StaggerItem key={m.title}>
                <div className="group h-full overflow-hidden rounded-2xl border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative h-40 w-full overflow-hidden">
                    {m.image ? (
                      <Image
                        src={m.image}
                        alt={m.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-100 to-amber-50">
                        <span className="text-4xl font-bold text-indigo-200">
                          {m.title[0]}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-7">
                    <h3 className="text-xl font-bold text-indigo-950">
                      {m.title}
                    </h3>
                    <p className="mt-2 leading-6 text-slate-600">{m.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
          <div className="mt-10 text-center">
            <a
              href="/ministries"
              className="text-sm font-semibold text-indigo-700 hover:text-indigo-900"
            >
              See all ministries →
            </a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {galleryImages.length > 0 && (
        <section className="bg-indigo-50">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <Reveal>
              <h2 className="text-center font-serif text-3xl font-bold tracking-tight text-indigo-950 sm:text-4xl">
                Life at Deeper Life
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-center text-lg text-slate-600">
                Moments from worship, fellowship, and life together as a
                church family.
              </p>
            </Reveal>
            <StaggerGrid className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {galleryImages.map((img) => (
                <StaggerItem key={img.id}>
                  <div className="group overflow-hidden rounded-xl">
                    <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                      <Lightbox src={img.url} alt={img.caption ?? "Church gallery photo"}>
                        <Image
                          src={img.url}
                          alt={img.caption ?? "Church gallery photo"}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </Lightbox>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
            <div className="mt-10 text-center">
              <Link
                href="/gallery"
                className="text-sm font-semibold text-indigo-700 hover:text-indigo-900"
              >
                See full gallery →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Give */}
      <section className="bg-gradient-to-br from-amber-50 to-white">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center sm:py-28">
          <Reveal>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-indigo-950 sm:text-4xl">
              Tithes &amp; Offerings
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600">
              &ldquo;Bring ye all the tithes into the storehouse&rdquo; —
              Malachi 3:10. Thank you for sowing into the work of God through
              this ministry.
            </p>
            <div className="mt-8">
              <MagneticLink
                href="/give"
                className="inline-block rounded-full bg-indigo-900 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-indigo-800"
              >
                Give Now
              </MagneticLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visit */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-28 lg:grid-cols-2 lg:items-center">
          <Reveal direction="left">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
                Plan Your Visit
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-indigo-950 sm:text-4xl">
                We&apos;d Love to Meet You
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-700">
                {CHURCH.address.line1}, {CHURCH.address.line2}{" "}
                {CHURCH.address.line3}
              </p>
              <p className="mt-2 text-lg leading-8 text-slate-700">
                <a href={`tel:${CHURCH.phone}`}>{CHURCH.phoneDisplay}</a>
                {" · "}
                <a href={`mailto:${CHURCH.email}`}>{CHURCH.email}</a>
              </p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                  `${CHURCH.address.line1}, ${CHURCH.address.line2} ${CHURCH.address.line3}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block rounded-full bg-indigo-900 px-7 py-3 text-base font-semibold text-white transition-all hover:scale-105 hover:bg-indigo-800"
              >
                Get Directions
              </a>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.15}>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <iframe
                title="Church location map"
                src="https://www.google.com/maps?q=6031+Tamar+Dr,+Columbia,+MD+21045&output=embed"
                className="h-[320px] w-full"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
