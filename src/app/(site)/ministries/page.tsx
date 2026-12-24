import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { getMinistriesData } from "@/lib/data";
import { StaggerGrid, StaggerItem } from "@/components/StaggerGrid";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = pageMeta({
  title: "Ministries",
  description:
    "Children's, Youth, Women's, Men's, Choir, and Outreach ministries at Deeper Life Bible Church, Columbia, Maryland. Find your place to grow and serve.",
  path: "/ministries",
});

export default async function MinistriesPage() {
  const MINISTRIES = await getMinistriesData();

  return (
    <>
      <PageHero
        path="/ministries"
        title="Ministries"
        subtitle="There's a place for everyone to grow and serve."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MINISTRIES.map((m) => (
              <StaggerItem key={m.title}>
                <Link
                  href={`/ministries/${m.slug}`}
                  className="group block h-full overflow-hidden rounded-2xl border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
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
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-indigo-950">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {m.desc}
                    </p>
                    {m.meetingTime && (
                      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-indigo-500">
                        {m.meetingTime}
                      </p>
                    )}
                    {m.ctaText && (
                      <p className="mt-2 text-sm font-semibold text-indigo-700">
                        {m.ctaText} →
                      </p>
                    )}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-indigo-50">
        <div className="mx-auto max-w-2xl px-6 py-16 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-indigo-950">
            Don&apos;t see where you fit?
          </h2>
          <p className="mt-3 text-slate-600">
            There&apos;s always a place to serve, even outside these teams.
            Let us know your gifts and we&apos;ll help you find your place.
          </p>
          <Link
            href="/serve"
            className="mt-6 inline-block rounded-full bg-indigo-900 px-7 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:bg-indigo-800"
          >
            Serve With Us →
          </Link>
        </div>
      </section>
    </>
  );
}
