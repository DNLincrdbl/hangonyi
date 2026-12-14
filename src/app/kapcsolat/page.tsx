import type { Metadata } from "next";
import { Mail, MapPin, Phone, Truck } from "lucide-react";
import { company, delivery } from "@/lib/site";
import { Container, PageHero } from "@/components/page-hero";
import { HoursTable } from "@/components/hours-table";
import { MapEmbed } from "@/components/map-embed";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description:
    "Hangonyi Pizzéria: bejárat a 3626 Hangony, Dózsa György út 2. mellett. Telefon: +36 70 60 80 811. Nyitvatartás, kiszállítás, ünnepnapi zárva tartás.",
};

const rows = [
  { icon: Phone, k: "Telefon", v: company.phone.display, href: company.phone.href, note: "Asztalfoglalás, rendelés, szoba, rendezvény. A szállásadó 24 órában elérhető a vendégeknek" },
  { icon: Mail, k: "E-mail", v: company.email, href: `mailto:${company.email}` },
  { icon: MapPin, k: "Bejárat", v: company.address.entrance, note: `A salakos autóbejárón át. Postacím: ${company.address.postal}` },
];

export default function Kapcsolat() {
  return (
    <>
      <PageHero
        crumb="Kapcsolat"
        image="/images/foto/tornac.jpg"
        alt="A porta faragott tornáca vörös fallal és kocsikerekekkel"
        title="Hívjon, írjon, jöjjön be"
        lead="Hétfő kivételével minden nap 17 órától várjuk. Asztalt foglalni ajánlott."
      />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div className=" bg-white p-6 ring-1 ring-csoki/8 sm:p-8">
            <ul className="divide-y divide-csoki/8">
              {rows.map(({ icon: Icon, k, v, href, note }) => (
                <li key={k} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 py-5 first:pt-0 last:pb-0">
                  <span className="row-span-2 flex size-11 items-center justify-center rounded-full bg-mesz-2 text-csoki">
                    <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <p className="text-sm text-ink-3">{k}</p>
                  <div>
                    {href ? (
                      <a href={href} className="inline-block break-words py-1.5 text-xl font-medium text-csoki hover:text-kuria sm:text-2xl">
                        {v}
                      </a>
                    ) : (
                      <p className="text-xl font-medium text-csoki sm:text-2xl">{v}</p>
                    )}
                    {note && <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{note}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 bg-mesz-2 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <Truck className="size-[18px] text-csoki" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="font-medium text-csoki">Kiszállítás, hétfő kivételével 17–21 óráig</h2>
              </div>
              <dl className="mt-3 grid gap-x-8 gap-y-2 text-[15px] sm:grid-cols-2">
                {delivery.map((d) => (
                  <div key={d.place}>
                    <dt className="font-medium text-ink">{d.place}</dt>
                    <dd className="text-ink-2">{d.rule}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <HoursTable showHolidays />
        </Container>
        <Container className="mt-6">
          <MapEmbed className="h-[460px]" />
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="grid gap-8 border-t border-csoki/10 pt-10 text-[15px] text-ink-2 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-medium text-csoki">Üzemeltető</p>
              <p className="mt-1">{company.legal.name}</p>
              <p>{company.legal.address}</p>
            </div>
            <div>
              <p className="font-medium text-csoki">Adószám</p>
              <p className="mt-1 tabular-nums">{company.legal.tax}</p>
            </div>
            <div>
              <p className="font-medium text-csoki">Bankszámlaszám</p>
              <p className="mt-1 tabular-nums">{company.legal.bank}</p>
            </div>
            <div>
              <p className="font-medium text-csoki">Közösségi oldalak</p>
              <a href={company.links.facebook} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block py-2.5 font-medium text-csoki hover:text-kuria">
                Hangonyi Pizzéria a Facebookon
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
