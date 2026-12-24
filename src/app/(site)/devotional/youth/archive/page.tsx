import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getDevotionalArchive } from "@/lib/data";
import PageHero from "@/components/PageHero";
import DevotionalArchiveList from "@/components/DevotionalArchiveList";

export const metadata: Metadata = pageMeta({
  title: "Youth Devotional Archive",
  description:
    "Browse past Higher Everyday youth devotionals from Deeper Christian Life Ministry. Revisit earlier teachings for young people.",
  path: "/devotional/youth/archive",
});

export default async function YouthDevotionalArchivePage() {
  const entries = await getDevotionalArchive("Youth");

  return (
    <>
      <PageHero
        path="/devotional/youth/archive"
        title="Youth Devotional Archive"
        subtitle="Browse past Higher Everyday devotionals."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <DevotionalArchiveList
            entries={entries}
            basePath="/devotional/youth"
          />
        </div>
      </section>
    </>
  );
}
