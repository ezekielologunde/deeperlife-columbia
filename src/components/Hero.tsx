import Image from "next/image";
import Link from "next/link";
import NextGathering from "@/components/NextGathering";
import type { Service } from "@/lib/next-gathering";

export default function Hero({
  services,
  venue,
  directionsUrl,
}: {
  services: Service[];
  venue: string;
  directionsUrl: string;
}) {
  return (
    <section className="bg-[#fbf7f0]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div>
          <h1 className="font-serif text-4xl font-bold leading-[1.1] text-indigo-950 sm:text-5xl">
            Come worship with us <span className="text-[#e07b12] sm:block">this Sunday.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
            Deeper Life Bible Church is a Bible-believing church family in Columbia, Maryland. Come
            as you are.
          </p>
          <div className="mt-7">
            <NextGathering services={services} venue={venue} />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/what-to-expect"
              className="rounded-full bg-indigo-900 px-7 py-3 font-semibold text-white hover:bg-indigo-800"
            >
              Plan a Visit
            </Link>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-indigo-950 px-7 py-3 font-semibold text-indigo-950 hover:bg-white"
            >
              Get Directions
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-b-2xl rounded-t-[7rem] lg:aspect-[4/5] lg:rounded-t-[14rem]">
          <Image
            src="/images/gallery/choir-worship.jpg"
            alt="Members singing during a service"
            fill
            priority
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover object-[62%_40%]"
          />
        </div>
      </div>
    </section>
  );
}
