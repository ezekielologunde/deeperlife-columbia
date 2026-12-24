import type { Metadata } from "next";
import { pageMeta, clip, describe } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getDevotionalByDate } from "@/lib/data";
import PageHero from "@/components/PageHero";
import DevotionalView from "@/components/DevotionalView";

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ date: string }>;
}): Promise<Metadata> {
  const { date } = await params;
  const devotional = await getDevotionalByDate(date, "Youth");
  if (!devotional) notFound();
  return pageMeta({
    title: clip(devotional.title, 35),
    description: describe(devotional.keyVerse.replace(/\n/g, " ")),
    path: `/devotional/youth/${date}`,
  });
}

export default async function YouthDevotionalByDatePage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  const devotional = await getDevotionalByDate(date, "Youth");

  if (!devotional) notFound();

  return (
    <>
      <PageHero
        title={devotional.title}
        subtitle={formatDate(devotional.date)}
        path={`/devotional/youth/${date}`}
        crumb={devotional.title}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <DevotionalView
            devotional={devotional}
            archiveHref="/devotional/youth/archive"
          />
        </div>
      </section>
    </>
  );
}
