"use client";

import { useEffect, useState } from "react";
import { churchNow, nextGathering, type Service } from "@/lib/next-gathering";

export default function NextGathering({
  services,
  venue,
}: {
  services: Service[];
  venue: string;
}) {
  // The server (and crawlers) get the first service; the browser then picks by the clock.
  const [service, setService] = useState<Service | undefined>(services[0]);

  useEffect(() => {
    const update = () => setService(nextGathering(services, churchNow()));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [services]);

  if (!service) return null;
  const inPerson = service.mode === "In Person";

  return (
    <div className="rounded-2xl border border-l-[6px] border-[#e9e2d6] border-l-[#e07b12] bg-white px-6 py-5">
      <p className="text-xs font-bold uppercase tracking-widest text-[#b45f06]">Next gathering</p>
      <p className="mt-1 font-serif text-2xl font-bold text-indigo-950">
        {service.name}, {service.time}
      </p>
      <p className="mt-1 text-sm text-slate-600">
        {inPerson ? (
          <>In person at {venue}</>
        ) : (
          <>
            On Zoom ·{" "}
            <a href="/join-online" className="font-semibold text-indigo-700 underline">
              how to join
            </a>
          </>
        )}
      </p>
    </div>
  );
}
