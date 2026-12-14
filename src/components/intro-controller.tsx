"use client";

import { useEffect } from "react";

import { INTRO_KEY } from "@/lib/intro";

export function IntroController() {
  useEffect(() => {
    const el = document.getElementById("intro");
    const html = document.documentElement;
    if (!el || html.classList.contains("intro-seen")) {
      html.classList.add("intro-done");
      return;
    }
    document.body.style.overflow = "hidden";
    let cancelled = false;

    const finish = () => {
      html.classList.add("intro-done");
      document.body.style.overflow = "";
      el.style.display = "none";
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
    };

    const exit = async () => {
      if (cancelled) return;
      const img = document.querySelector<HTMLImageElement>("[data-hero-image]");
      if (img && !img.complete) {
        await Promise.race([
          new Promise((r) => img.addEventListener("load", r, { once: true })),
          new Promise((r) => setTimeout(r, 1200)),
        ]);
      }
      if (cancelled) return;
      el.classList.add("is-leaving");
      html.classList.add("intro-leaving");
      setTimeout(() => !cancelled && finish(), 950);
    };

    const t = setTimeout(exit, 2300);
    return () => {
      cancelled = true;
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);
  return null;
}
