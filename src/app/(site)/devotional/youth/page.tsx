import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getTodayDevotional } from "@/lib/data";
import PageHero from "@/components/PageHero";
import DevotionalView from "@/components/DevotionalView";
import DevotionalAudienceSwitch from "@/components/DevotionalAudienceSwitch";

export const metadata: Metadata = pageMeta({
  title: "Youth Devotional",
  description:
    "Read today's DCLM Higher Everyday devotional, Bible-based daily teaching written for young people, shared by Deeper Life Bible Church in Columbia, MD.",
  path: "/devotional/youth",
});

export default async function YouthDevotionalPage() {
  const result = await getTodayDevotional("Youth");

  return (
    <>
      <PageHero
        path="/devotional/youth"
        title="Youth Devotional"
        subtitle="Higher Everyday — a daily word for young people growing in Christ."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <DevotionalAudienceSwitch active="Youth" />
          {result ? (
            <DevotionalView
              devotional={result.devotional}
              isToday={result.isToday}
              archiveHref="/devotional/youth/archive"
            />
          ) : (
            <p className="text-center text-slate-500">
              No devotional available yet. Please check back soon.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
