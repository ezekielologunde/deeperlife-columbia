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
import Hero from "@/components/Hero";
import Lightbox from "@/components/Lightbox";
import { Inter_Tight } from "next/font/google";

const display = Inter_Tight({ subsets: ["latin"] });

const H2 = "text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl";
const PAD = "px-5 py-20 sm:px-12 lg:px-18 lg:py-28";
const BUTTON = "inline-block rounded-full px-7 py-3 font-medium";

const FIRST_VISIT = [
  ["What happens?", "Prayer, worship in song, and a Bible-based message. Expect a warm atmosphere."],
  ["What do I wear?", "Come as you are. We care about you being there, not what you have on."],
  ["What about children?", "Families worship together, and our Children\u2019s Ministry team helps kids feel welcome."],
  ["Where do I park?", "There is parking at Jeffers Hill Center. A member near the entrance will gladly help."],
  ["Do I bring anything?", "Just yourself. Bring a Bible if you have one; it isn\u2019t required."],
];

const BELIEFS = [
  "The Bible is the inspired, infallible Word of God.",
  "Salvation is by grace through faith in Jesus Christ.",
  "A life of holiness and separation unto God.",
  "The power of prayer and the Holy Spirit.",
  "The Great Commission: making disciples of all nations.",
];

const GLOBAL = [
  ["Global Crusade with Kumuyi", "Worldwide gospel crusades and revival meetings.", "https://gckhq.org/"],
  ["DCLM events", "Conventions, congresses and special programs from headquarters.", "https://dclm.org/events/"],
  ["DCLM webcast", "Watch live services and global programs from anywhere.", "https://webcast.dclm.org/"],
];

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
  const soloPhoto =
    CHURCH.pastorPhoto || CHURCH.leadership.find((l) => l.name === CHURCH.pastor)?.photoUrl;
  const pastorPhoto = soloPhoto || CHURCH.pastorAndWifePhoto;
  const pastorAlt = [
    soloPhoto || !CHURCH.pastor ? CHURCH.pastor : `${CHURCH.pastor} and his wife`,
    "Senior Pastor",
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className={`${display.className} text-lg text-navy`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <Hero services={CHURCH.services} />

      <section className={`${PAD} grid gap-12 lg:grid-cols-[7fr_5fr] lg:items-center`}>
        <Reveal>
          <h2 className={H2}>Welcome home</h2>
          {CHURCH.description.map((paragraph, i) => (
            <p key={i} className={`mt-5 max-w-[60ch] ${i === 0 ? "text-xl sm:text-2xl" : ""}`}>
              {paragraph}
            </p>
          ))}
          <Link href="/about" className="mt-6 inline-block underline underline-offset-4">
            Our story
          </Link>
        </Reveal>
        {pastorPhoto && (
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src={pastorPhoto}
              alt={pastorAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[50%_20%]"
            />
          </div>
        )}
      </section>

      <section className={`${PAD} bg-navy text-white`}>
        <h2 className={H2}>Join us this week</h2>
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {CHURCH.services.map((s) => (
            <li key={s.name} className="rounded-2xl bg-white p-8 text-navy">
              <h3 className="text-xl font-semibold">{s.name}</h3>
              <p className="my-2 text-5xl font-semibold tracking-tight text-church-red">{s.time}</p>
              <p>{s.mode}</p>
            </li>
          ))}
        </ul>
        <Link href="/join-online" className="mt-8 inline-block underline underline-offset-4">
          Join a Zoom meeting
        </Link>
      </section>

      <section className={`${PAD} grid gap-12 bg-mist lg:grid-cols-[5fr_7fr]`}>
        <div className="relative min-h-72 overflow-hidden rounded-2xl">
          <Image
            src="/images/gallery/womens-fellowship.jpg"
            alt="Members standing together in prayer"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover brightness-125"
          />
        </div>
        <div>
          <h2 className={H2}>Your first visit</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {FIRST_VISIT.map(([q, a]) => (
              <div key={q}>
                <dt className="text-xl font-semibold">{q}</dt>
                <dd className="mt-1">{a}</dd>
              </div>
            ))}
            <div>
              <dt className="text-xl font-semibold">Questions?</dt>
              <dd className="mt-1">
                Call{" "}
                <a href={`tel:${CHURCH.phone}`} className="underline underline-offset-4">
                  {CHURCH.phoneDisplay}
                </a>{" "}
                before you come.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className={`${PAD} grid gap-12 lg:grid-cols-2`}>
        <h2 className={H2}>What we believe</h2>
        <div>
          <ul className="grid gap-4">
            {BELIEFS.map((belief) => (
              <li key={belief} className="rounded-2xl bg-mist px-6 py-5 text-xl">
                {belief}
              </li>
            ))}
          </ul>
          <Link href="/beliefs" className="mt-6 inline-block underline underline-offset-4">
            Statement of faith
          </Link>
        </div>
      </section>

      {MINISTRIES.length > 0 && (
        <section className={`${PAD} bg-mist`}>
          <h2 className={H2}>A place for everyone</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MINISTRIES.map((m) => (
              <li key={m.slug}>
                <Link href={`/ministries/${m.slug}`} className="block h-full rounded-2xl bg-white p-8">
                  <h3 className="text-xl font-semibold text-church-red">{m.title}</h3>
                  <p className="mt-2">{m.desc}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {CHURCH.leadership.length > 0 && (
        <section className={PAD}>
          <h2 className={H2}>Our leaders</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {CHURCH.leadership.map((l) => (
              <li key={l.name}>
                <div className="relative aspect-square max-w-[15rem] overflow-hidden rounded-2xl bg-mist">
                  {l.photoUrl && (
                    <Image
                      src={l.photoUrl}
                      alt={l.name}
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover object-[50%_15%]"
                    />
                  )}
                </div>
                <h3 className="mt-4 text-xl font-semibold">{l.name}</h3>
                <p>{l.title}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {nextEvent && (
        <section className={`${PAD} bg-mist`}>
          <h2 className={H2}>Coming up</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center">
            {nextEvent.flyer && (
              <Lightbox src={nextEvent.flyer} alt={nextEvent.title}>
                <Image
                  src={nextEvent.flyer}
                  alt={nextEvent.title}
                  width={900}
                  height={1200}
                  className="h-auto w-full rounded-2xl"
                />
              </Lightbox>
            )}
            <div>
              <p className="font-medium text-church-red">
                {[nextEvent.date, nextEvent.time].filter(Boolean).join(" \u00b7 ")}
              </p>
              <h3 className="mt-2 text-3xl font-semibold">{nextEvent.title}</h3>
              {nextEvent.subtitle && <p className="mt-3 text-xl">{nextEvent.subtitle}</p>}
              {nextEvent.description && <p className="mt-4">{nextEvent.description}</p>}
              {nextEvent.venue && <p className="mt-4">{nextEvent.venue}</p>}
              <Link href="/events" className={`${BUTTON} mt-8 bg-church-red text-white`}>
                See all events
              </Link>
            </div>
          </div>
          {laterEvents.length > 0 && (
            <ul className="mt-12 grid gap-6 sm:grid-cols-2">
              {laterEvents.map((event) => (
                <li key={event.id} className="rounded-2xl bg-white p-8">
                  <p className="font-medium text-church-red">{event.date}</p>
                  <h3 className="mt-1 text-xl font-semibold">{event.title}</h3>
                  {event.subtitle && <p className="mt-1">{event.subtitle}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {devotionalResult && (
        <section className="relative flex min-h-[520px] items-end overflow-hidden text-white">
          <Image
            src="/images/gallery/prayer.jpg"
            alt="Members in prayer"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/20" />
          <div className="relative px-5 py-12 sm:px-12 lg:px-18">
            <p className="font-medium">Today&rsquo;s word</p>
            <h2 className={`${H2} mt-2`}>{devotionalResult.devotional.title}</h2>
            <p className="mt-4 max-w-[50ch] text-xl">
              {devotionalResult.devotional.keyVerse.split("\n")[0]}
            </p>
            <Link href="/devotional" className={`${BUTTON} mt-6 bg-white text-navy`}>
              Read the devotional
            </Link>
          </div>
        </section>
      )}

      <section className={`${PAD} bg-navy text-white`}>
        <h2 className={H2}>One family worldwide</h2>
        <p className="mt-5 max-w-[65ch]">{CHURCH.history}</p>
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {GLOBAL.map(([title, text, href]) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full rounded-2xl bg-white p-8 text-navy"
              >
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2">{text}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {galleryImages.length > 0 && (
        <section className={PAD}>
          <h2 className={H2}>Life together</h2>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {galleryImages.map((img) => (
              <li key={img.id} className="relative aspect-square overflow-hidden rounded-2xl bg-mist has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-amber-500">
                <Lightbox src={img.url} alt={img.caption ?? "Church gallery photo"}>
                  <Image
                    src={img.url}
                    alt={img.caption ?? "Church gallery photo"}
                    fill
                    sizes="(min-width: 1024px) 16vw, 50vw"
                    className="object-cover"
                  />
                </Lightbox>
              </li>
            ))}
          </ul>
          <Link href="/gallery" className="mt-8 inline-block underline underline-offset-4">
            See full gallery
          </Link>
        </section>
      )}

      <section className={`${PAD} bg-church-red text-white`}>
        <h2 className={H2}>Give</h2>
        <p className="mt-5 max-w-[50ch]">
          &ldquo;Bring ye all the tithes into the storehouse.&rdquo; Malachi 3:10
        </p>
        <Link href="/give" className={`${BUTTON} mt-6 bg-white text-navy`}>
          Give online
        </Link>
      </section>

      <section className={`${PAD} grid gap-12 lg:grid-cols-2 lg:items-center`}>
        <div>
          <h2 className={H2}>We&rsquo;d love to meet you</h2>
          <p className="mt-6 text-xl">
            {CHURCH.address.line1}, {CHURCH.address.line2} {CHURCH.address.line3}
          </p>
          <p className="mt-2">
            <a href={`tel:${CHURCH.phone}`}>{CHURCH.phoneDisplay}</a>
            {" \u00b7 "}
            <a href={`mailto:${CHURCH.email}`}>{CHURCH.email}</a>
          </p>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BUTTON} mt-8 bg-church-red text-white`}
          >
            Get directions
          </a>
        </div>
        <iframe
          title="Church location map"
          src="https://www.google.com/maps?q=6031+Tamar+Dr,+Columbia,+MD+21045&output=embed"
          className="h-[320px] w-full rounded-2xl"
          loading="lazy"
        />
      </section>
    </div>
  );
}
