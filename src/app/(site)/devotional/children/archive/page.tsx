import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getDevotionalArchive } from "@/lib/data";
import PageHero from "@/components/PageHero";
import DevotionalArchiveList from "@/components/DevotionalArchiveList";

export const metadata: Metadata = pageMeta({
  title: "Children's Devotional Archive",
  description:
    "Browse past Sincere Milk children's devotionals from Deeper Christian Life Ministry. Revisit earlier Bible lessons for kids.",
  path: "/devotional/children/archive",
});

export default async function ChildrenDevotionalArchivePage() {
  const entries = await getDevotionalArchive("Children");

  return (
    <>
      <PageHero
        path="/devotional/children/archive"
        title="Children's Devotional Archive"
        subtitle="Browse past Sincere Milk devotionals."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <DevotionalArchiveList
            entries={entries}
            basePath="/devotional/children"
          />
        </div>
      </section>
    </>
  );
}
