"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import NextGathering from "@/components/NextGathering";
import type { Service } from "@/lib/next-gathering";

const SLIDES = [
  {
    src: "/images/gallery/choir-worship.jpg",
    alt: "Members singing during a service",
    position: "object-[74%_35%] sm:object-[60%_35%]",
  },
  {
    src: "/images/gallery/welcome.jpg",
    alt: "A member praying with her Bible",
    position: "object-[50%_40%] lg:object-[50%_60%]",
  },
  {
    src: "/images/gallery/fellowship.jpg",
    alt: "A member reading a song sheet",
    position: "object-[8%_40%] lg:object-[50%_60%]",
  },
];

export default function Hero({ services }: { services: Service[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <section className="relative h-[calc(100svh-4.5rem)] min-h-[600px] overflow-hidden bg-navy text-white">
      <div className={paused ? "hero-slides hero-paused" : "hero-slides"}>
        {SLIDES.map((slide, i) => (
          <div key={slide.src} className="hero-slide">
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              preload={i === 0}
              sizes="100vw"
              className={`object-cover ${slide.position}`}
            />
          </div>
        ))}
      </div>
      {/* Keeps the white text readable over any photo. */}
      <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-black/90 via-black/65 to-transparent lg:top-[25%] lg:from-black/85 lg:via-black/55" />

      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        className="hero-pause absolute right-4 top-4 rounded-full bg-black/60 px-4 py-2 text-sm font-medium"
      >
        {paused ? "Play photos" : "Pause photos"}
      </button>

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 px-5 pb-5 sm:px-12 sm:pb-10 lg:flex-row lg:items-end lg:justify-between lg:px-18">
        <NextGathering services={services} />
        <div className="shrink-0 rounded-2xl bg-white p-5 text-navy sm:p-7 lg:w-[22rem]">
          <h2 className="text-xl font-semibold">New here?</h2>
          <p className="mt-2 hidden sm:block">Come as you are. Families worship together.</p>
          <Link
            href="/what-to-expect"
            className="mt-4 inline-block rounded-full bg-church-red px-6 py-3 font-medium text-white"
          >
            What to expect
          </Link>
        </div>
      </div>
    </section>
  );
}
