import type { Metadata } from "next";
import { pageMeta, clip, describe } from "@/lib/seo";
import Image from "next/image";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db/client";
import { posts } from "@/lib/db/schema";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";

async function getPost(slug: string) {
  const [post] = await db
    .select()
    .from(posts)
    .where(and(eq(posts.slug, slug), eq(posts.published, true)))
    .limit(1);
  return post;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return pageMeta({
    title: clip(post.title, 35),
    description: describe(post.excerpt ?? post.title, "News and messages from Deeper Life Bible Church, Columbia, Maryland."),
    path: `/posts/${slug}`,
    type: "article",
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <PageHero
        path={`/posts/${slug}`}
        crumb={post.title}
        title={post.title}
        subtitle={
          post.published_at
            ? new Date(post.published_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : undefined
        }
      />

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Reveal>
            {post.cover_image && (
              <div className="mb-10 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                <Image
                  src={post.cover_image}
                  alt={post.title}
                  width={1200}
                  height={675}
                  className="h-auto w-full"
                />
              </div>
            )}
            <div className="prose prose-slate max-w-none">
              {post.body
                .split(/\n\s*\n/)
                .filter(Boolean)
                .map((paragraph: string, i: number) => (
                  <p key={i} className="mt-4 leading-7 text-slate-700 first:mt-0">
                    {paragraph}
                  </p>
                ))}
            </div>
            {post.author && (
              <p className="mt-8 text-sm font-medium text-slate-500">
                — {post.author}
              </p>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
