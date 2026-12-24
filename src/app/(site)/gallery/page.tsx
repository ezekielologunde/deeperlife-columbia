import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { getGalleryImages } from "@/lib/data";
import { StaggerGrid, StaggerItem } from "@/components/StaggerGrid";
import PageHero from "@/components/PageHero";
import Lightbox from "@/components/Lightbox";

export const metadata: Metadata = pageMeta({
  title: "Photo Gallery",
  description:
    "Photos of worship, fellowship, and life together at Deeper Life Bible Church, a Bible church family in Columbia, Maryland. Browse recent moments.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <>
      <PageHero
        path="/gallery"
        title="Gallery"
        subtitle="Moments from worship, fellowship, and life together as a church family."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          {images.length > 0 ? (
            <StaggerGrid className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {images.map((img) => (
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
          ) : (
            <p className="text-center text-slate-500">
              Photos from church life will appear here soon.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
