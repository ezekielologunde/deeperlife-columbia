import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { getChurchData } from "@/lib/data";
import Reveal from "@/components/Reveal";
import { StaggerGrid, StaggerItem } from "@/components/StaggerGrid";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = pageMeta({
  title: "Service Times",
  description:
    "Sunday worship, Bible study, and prayer meeting times at Deeper Life Bible Church, our Bible church in Columbia, Maryland. Everyone is welcome.",
  path: "/services",
});

export default async function ServicesPage() {
  const CHURCH = await getChurchData();

  return (
    <>
      <PageHero
        path="/services"
        title="Join Us for Worship"
        subtitle="Everyone is welcome — come as you are."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CHURCH.services.map((s) => (
              <StaggerItem key={s.name}>
                <div className="h-full rounded-2xl border border-slate-200 p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
                    {s.name}
                  </p>
                  <p className="mt-3 text-lg font-bold text-indigo-950">
                    {s.time}
                  </p>
                  <span
                    className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      s.mode === "In Person"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-indigo-100 text-indigo-800"
                    }`}
                  >
                    {s.mode}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-10 text-center text-sm text-slate-500">
            Zoom-only meetings? Find the link on our{" "}
            <a
              href="/join-online"
              className="font-semibold text-indigo-700 hover:text-indigo-900"
            >
              Join Online
            </a>{" "}
            page.
          </div>

          <Reveal>
            <div className="mx-auto mt-16 max-w-3xl overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <Image
                src="/images/gallery/bible-study.webp"
                alt="Members with their Bibles during worship at Deeper Life Bible Church Columbia"
                width={680}
                height={1020}
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
