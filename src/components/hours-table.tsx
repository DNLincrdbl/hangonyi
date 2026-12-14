"use client";

import { closedDays, fmt, hours, kitchen, weekOrder } from "@/lib/site";
import { useOpenStatus } from "./use-open-status";
import { OpenBadge } from "./open-badge";

/** Nyitvatartás a mai nap kiemelésével */
export function HoursTable({ showHolidays = false }: { showHolidays?: boolean }) {
  const status = useOpenStatus();
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-csoki/25 pb-4">
        <h3 className="display text-3xl text-ink">Nyitvatartás</h3>
        <OpenBadge />
      </div>
      <dl className="divide-y divide-csoki/10">
        {weekOrder.map((i) => {
          const d = hours[i];
          const today = status?.today === i;
          return (
            <div
              key={d.label}
              className={`-mx-3 flex items-center justify-between px-3 py-3.5 tabular-nums ${today ? "bg-mesz-2" : ""}`}
            >
              <dt className={`${today ? "text-kuria" : "text-ink"}`}>
                {d.label}
                {today && <span className="ml-2 text-sm font-normal text-ink-3">ma</span>}
              </dt>
              <dd className={d.open === null ? "text-ink-3" : "text-ink"}>
                {d.open === null || d.close === null ? "Zárva" : `${fmt(d.open)}–${fmt(d.close)}`}
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-5 text-[15px] leading-relaxed text-ink-2">
        A konyha {kitchen.open}-tól {kitchen.close}-ig főz, az utolsó ételrendelést {kitchen.lastOrder}-kor vesszük fel. Asztalt
        foglalni ajánlott, hat főtől kérjük előre jelezni az étkezési igényt.
      </p>
      {showHolidays && (
        <div className="mt-6 border-l border-kuria/50 pl-5">
          <h4 className="font-medium text-csoki">Biztosan zárva tartunk</h4>
          <ul className="mt-2 space-y-1 text-[15px] text-ink-2">
            {closedDays.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
