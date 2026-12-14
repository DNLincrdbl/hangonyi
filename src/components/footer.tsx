import Link from "next/link";
import { company, kitchen, nav } from "@/lib/site";
import { Logo } from "./logo";
import { OpenBadge } from "./open-badge";

const linkCls = "inline-block py-2 text-[15px] text-krem/85 transition-colors hover:text-white md:py-1.5";

export function Footer() {
  return (
    <footer className="on-dark bg-csoki text-krem">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        <div className="grid gap-10 border-b border-krem/10 py-20 sm:py-28 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <p className="display max-w-[14ch] text-balance text-[clamp(2.6rem,6vw,5.4rem)] leading-[1] text-white">
            Asztalt foglalna, vagy rendelne?
          </p>
          <div className="lg:justify-self-end lg:text-right">
            <a href={company.phone.href} className="display block text-[clamp(2rem,4vw,3.4rem)] leading-none tabular-nums text-tornac hover:text-white">
              {company.phone.display}
            </a>
            <p className="mt-4 text-krem-2">
              A konyha {kitchen.open}–{kitchen.close} között főz, hétfőn zárva
            </p>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <OpenBadge tone="dark" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-krem-2">
              Étterem és szálláshely 1735-ben emelt falak közt. {company.tagline}.
            </p>
          </div>

          <div>
            <h2 className="smallcaps text-tornac">Oldalak</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={linkCls}>
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/oktatas" className={linkCls}>
                  Oktatás
                </Link>
              </li>
              <li>
                <Link href="/hazirend" className={linkCls}>
                  Házirend
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-6 text-[15px]">
            <div>
              <h2 className="smallcaps text-tornac">Bejárat</h2>
              <p className="mt-4">{company.address.entrance}</p>
              <p className="text-krem-2">Postacím: {company.address.postal}</p>
              <a href={`mailto:${company.email}`} className={linkCls}>
                {company.email}
              </a>
            </div>
            <div className="flex flex-wrap gap-x-6">
              <a href={company.links.facebook} target="_blank" rel="noopener noreferrer" className={linkCls}>
                Facebook
              </a>
              <a href={company.links.szallas} target="_blank" rel="noopener noreferrer" className={linkCls}>
                Szallas.hu
              </a>
              <a href={company.links.kamrakincsek} target="_blank" rel="noopener noreferrer" className={linkCls}>
                Kamrakincsek webshop
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-krem/10 py-8 text-xs text-krem-2 sm:flex-row sm:items-center sm:justify-between">
          <Logo tone="light" className="h-10 w-auto opacity-80" />
          <p className="flex flex-wrap gap-x-5 gap-y-1 sm:justify-end">
            <span>{company.legal.name}</span>
            <span>{company.legal.address}</span>
            <span>Adószám: {company.legal.tax}</span>
            <span>© {company.porta}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
