"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { company, mapsEmbed, mapsLink } from "@/lib/site";

/** A Google Térkép csak kattintásra töltődik be (sütik és sebesség miatt) */
export function MapEmbed({ className = "" }: { className?: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-mesz-2 ${className}`}>
      {on ? (
        <iframe
          title={`Térkép: ${company.address.entrance}`}
          src={mapsEmbed}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
          <div className="flex size-14 items-center justify-center rounded-full border border-kuria/40 text-kuria">
            <MapPin className="size-6" strokeWidth={1.25} aria-hidden="true" />
          </div>
          <div>
            <p className="display text-2xl text-ink">{company.address.entrance}</p>
            <p className="mt-1 text-[15px] text-ink-2">A salakos autóbejárón át, ingyenes udvari parkolóval</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setOn(true)}
              className="h-11 bg-csoki px-5 text-[15px] font-medium text-krem transition-colors hover:bg-csoki-3"
            >
              Térkép betöltése
            </button>
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center border border-csoki/25 px-5 text-[15px] font-medium text-csoki hover:bg-mesz-3"
            >
              Útvonaltervezés
            </a>
          </div>
          <p className="max-w-xs text-xs text-ink-3">A térkép a Google szolgáltatása, betöltéskor sütiket helyezhet el.</p>
        </div>
      )}
    </div>
  );
}
