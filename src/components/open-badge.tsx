"use client";

import { useOpenStatus } from "./use-open-status";

export function OpenBadge({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const status = useOpenStatus();
  const dark = tone === "dark";
  return (
    <span
      aria-live="polite"
      className={`inline-flex min-h-8 items-center gap-2.5 text-sm tabular-nums ${dark ? "text-krem" : "text-ink-2"} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`size-2.5 shrink-0 rounded-full ${
          status === null
            ? "bg-ink-3/40"
            : status.open
              ? "bg-[#3f9a62] shadow-[0_0_0_4px_rgba(63,154,98,0.2)]"
              : dark
                ? "bg-krem-2/60"
                : "bg-ink-3/60"
        }`}
      />
      <span className={status === null ? "opacity-0" : "transition-opacity duration-300"}>
        {status?.text ?? "Nyitvatartás"}
      </span>
    </span>
  );
}
