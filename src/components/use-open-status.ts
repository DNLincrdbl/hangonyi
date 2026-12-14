"use client";

import { useEffect, useState } from "react";
import { fmt, hours } from "@/lib/site";

export type OpenStatus = { open: boolean; text: string; today: number; kitchen: boolean } | null;

function budapestNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Budapest",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, mins: Number(get("hour")) * 60 + Number(get("minute")) };
}

const onDay = ["vasárnap", "hétfőn", "kedden", "szerdán", "csütörtökön", "pénteken", "szombaton"];

export function computeStatus(day: number, mins: number): NonNullable<OpenStatus> {
  const d = hours[day];
  if (d.open !== null && d.close !== null && mins >= d.open && mins < d.close) {
    const kitchen = mins < 21 * 60 - 15;
    return {
      open: true,
      kitchen,
      text: kitchen ? `Nyitva ${fmt(d.close)}-ig, a konyha 21:00-ig főz` : `Nyitva ${fmt(d.close)}-ig, a konyha már zárt`,
      today: day,
    };
  }
  if (d.open !== null && mins < d.open) {
    return { open: false, kitchen: false, text: `Ma ${fmt(d.open)}-kor nyitunk`, today: day };
  }
  for (let i = 1; i <= 7; i++) {
    const n = (day + i) % 7;
    const o = hours[n].open;
    if (o !== null) {
      const when = i === 1 ? "holnap" : onDay[n];
      return { open: false, kitchen: false, text: `Zárva, ${when} ${fmt(o)}-kor nyitunk`, today: day };
    }
  }
  return { open: false, kitchen: false, text: "Zárva", today: day };
}

/** Kliensoldalon, budapesti idő szerint számolt nyitvatartás */
export function useOpenStatus(): OpenStatus {
  const [status, setStatus] = useState<OpenStatus>(null);
  useEffect(() => {
    const tick = () => {
      const { day, mins } = budapestNow();
      setStatus(computeStatus(day, mins));
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return status;
}
