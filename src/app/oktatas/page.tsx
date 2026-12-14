import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { company } from "@/lib/site";
import { Container, PageHero, SectionHead } from "@/components/page-hero";
import { PillLink } from "@/components/pill-link";
import { ApplyForm } from "@/components/apply-form";
import { TulipMark } from "@/components/tornac";

export const metadata: Metadata = {
  title: "Gyakorlati képzés",
  description:
    "Gyakorlati képzőhely szakács, pincér-vendégtéri szakember és fogadós-panziós tanulóknak a Hangonyi Pizzériában, BOKIK mesterszakács vezetésével.",
};

export default function Oktatas() {
  return (
    <>
      <PageHero
        crumb="Oktatás"
        image="/images/foto/begyero-tanulok.jpg"
        alt="Felszolgáló tanulók tálalnak egy kóstolón"
        position="50% 30%"
        title="Töltsd nálunk a gyakorlatot"
        lead="Szakmai utánpótlás-nevelés mesterszakács vezetésével, 2014 óta. Átjelentkezésben is segítünk."
      />

      <section className="py-20 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHead
              title="Bevonunk a munkába"
              lead="A tanulók nálunk a termelés részesei, a felmerülő gondokra közösen keresünk megoldást. Az itt végzettek megállják a helyüket a szakmájukban."
            />
            <h3 className="mt-12 font-medium text-csoki">Ezekben a szakmákban fogadunk tanulót</h3>
            <ul className="mt-3 space-y-3 text-[17px] text-ink-2">
              {["Szakács", "Pincér-vendégtéri szakember", "Fogadós-panziós"].map((t) => (
                <li key={t} className="flex gap-3">
                  <TulipMark className="mt-1.5 size-4 shrink-0 text-kuria" />
                  {t}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 font-medium text-csoki">Amit adni tudunk</h3>
            <ul className="mt-3 space-y-3 text-[17px] text-ink-2">
              {[
                "Több mint 10 év oktatói és gyakorlati tapasztalat",
                "Záróvizsgáztatásban is részt vettünk",
                "A BOKIK elismerése a tanulóképzésért",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <TulipMark className="mt-1.5 size-4 shrink-0 text-kuria" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 bg-mesz-2 p-6 text-[15px] leading-relaxed text-ink-2">
              <p className="font-medium text-csoki">Kérdésed van?</p>
              <p className="mt-1">
                Hívj minket, vagy gyere el, nézz körül. Címünk: {company.address.postal}, a főbejárat a Dózsa György út 2. melletti
                salakos autóbejárón át.
              </p>
              <div className="mt-4">
                <PillLink href={company.phone.href} variant="dark" icon={Phone}>
                  {company.phone.display}
                </PillLink>
              </div>
            </div>
          </div>
          <div>
            <h2 className="display text-3xl text-csoki">Jelentkezés</h2>
            <p className="mb-6 mt-3 text-[17px] leading-relaxed text-ink-2">
              Telefonon, e-mailben, postán vagy személyesen is jelentkezhetsz. Az alábbi űrlap a levelezőprogramodban kitöltött levelet készít nekünk.
            </p>
            <ApplyForm />
          </div>
        </Container>
      </section>
    </>
  );
}
