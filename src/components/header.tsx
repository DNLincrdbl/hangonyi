"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { company, nav } from "@/lib/site";
import { OpenBadge } from "./open-badge";

const left = nav.slice(0, 4);
const right = nav.slice(4);

/** Szóvédjegy: Bodoni név, alatta ritkított alcím */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex flex-col items-center leading-none ${className}`}>
      <span className="display text-[28px] sm:text-[32px]">Hangonyi</span>
      <span className="smallcaps mt-1.5 !text-[9px] !tracking-[0.32em] opacity-75">Pizzéria és vendégház</span>
    </span>
  );
}

function NavItem({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <li>
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={`group relative flex h-12 items-center px-3 text-[14px] tracking-[0.03em] transition-colors 2xl:px-4 ${
          active ? "text-white" : "text-krem/80 hover:text-white"
        }`}
      >
        {label}
        <span
          aria-hidden="true"
          className={`absolute inset-x-3 bottom-2 h-px origin-left bg-tornac transition-transform duration-500 ease-out 2xl:inset-x-4 ${
            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
          }`}
        />
      </Link>
    </li>
  );
}

export function Header() {
  const pathname = usePathname();
  // A menü ahhoz az útvonalhoz tartozik, ahol megnyitották: navigáláskor magától bezárul
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const toggle = () => setOpenAt(open ? null : pathname);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50 text-krem">
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 border-b transition-[background-color,border-color] duration-500 ${
          solid ? "border-krem/10 bg-csoki/95 backdrop-blur-md" : "border-transparent bg-transparent"
        }`}
      />
      <div
        className={`mx-auto grid max-w-[1480px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 transition-[height] duration-500 sm:px-8 ${
          scrolled ? "h-[72px]" : "h-[84px] sm:h-[100px]"
        }`}
      >
        <div className="flex items-center">
          <button
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls="mobil-menu"
            className="flex h-12 items-center gap-3 pr-2 text-[14px] tracking-[0.03em] xl:hidden"
          >
            <span aria-hidden="true" className="relative block h-3 w-7">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px bg-current transition-[transform,width] duration-300 ${open ? "w-full -translate-y-1.5 -rotate-45" : "w-4/6"}`}
              />
            </span>
            <span className="hidden sm:inline">{open ? "Bezárás" : "Menü"}</span>
            <span className="sr-only sm:hidden">{open ? "Menü bezárása" : "Menü megnyitása"}</span>
          </button>
          <nav aria-label="Fő navigáció, első rész" className="hidden xl:block">
            <ul className="flex items-center">
              {left.map((n) => (
                <NavItem key={n.href} {...n} active={pathname === n.href} />
              ))}
            </ul>
          </nav>
        </div>

        <Link href="/" aria-label={`${company.name}, főoldal`} className="py-2 text-white">
          <Wordmark />
        </Link>

        <div className="flex items-center justify-end">
          <nav aria-label="Fő navigáció, második rész" className="hidden xl:block">
            <ul className="flex items-center">
              {right.map((n) => (
                <NavItem key={n.href} {...n} active={pathname === n.href} />
              ))}
            </ul>
          </nav>
          <a
            href={company.phone.href}
            className="ml-4 hidden h-11 items-center border border-krem/35 px-5 text-[14px] tracking-[0.03em] transition-colors duration-300 hover:border-tornac hover:bg-tornac hover:text-csoki md:inline-flex"
          >
            Asztalfoglalás
          </a>
          <a
            href={company.phone.href}
            className="flex size-12 items-center justify-center md:hidden"
            aria-label={`Hívás: ${company.phone.display}`}
          >
            <Phone className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div
        id="mobil-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t border-krem/10 bg-csoki xl:hidden"
      >
        <nav aria-label="Mobil navigáció" className="mx-auto flex min-h-full max-w-2xl flex-col px-6 pb-12 pt-8 sm:px-10">
          <ul>
            {[{ href: "/", label: "Főoldal" }, ...nav].map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`display flex items-center py-2 text-[2.5rem] leading-tight sm:text-5xl ${
                      active ? "text-tornac" : "text-krem hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto space-y-3 border-t border-krem/10 pt-8 text-[15px]">
            <OpenBadge tone="dark" />
            <a href={company.phone.href} className="block py-1 tabular-nums text-white">
              {company.phone.display}
            </a>
            <p className="text-krem-2">{company.address.entrance}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
