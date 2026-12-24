"use client";

import { useEffect, useState } from "react";
import { churchNow, nextGathering, serviceMoment, type Service } from "@/lib/next-gathering";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function NextGathering({ services }: { services: Service[] }) {
  // The server (and crawlers) get the first service; the browser then picks by the clock.
  const [service, setService] = useState<Service | undefined>(services[0]);

  useEffect(() => {
    const update = () => setService(nextGathering(services, churchNow()));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [services]);

  const moment = service && serviceMoment(service);

  return (
    <div>
      <h1 className="font-semibold tracking-tight">
        <span className="block text-lg sm:text-2xl">Bible church in Columbia, Maryland</span>
        {service && (
          <span className="mt-1 block text-4xl leading-[1.08] sm:text-6xl lg:text-7xl">
            {moment ? `${DAYS[moment.day]} at ${service.time}` : `${service.name}, ${service.time}`}
          </span>
        )}
      </h1>
      {service && (
        <p className="mt-2 text-lg">
          {service.name},{" "}
          {service.mode === "In Person" ? (
            "in person"
          ) : (
            <>
              on Zoom (
              <a href="/join-online" className="underline underline-offset-4">
                how to join
              </a>
              )
            </>
          )}
        </p>
      )}
    </div>
  );
}
