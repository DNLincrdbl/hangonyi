import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bath, Car, Flame, Phone, Refrigerator, Tv, Wifi } from "lucide-react";
import { company, rooms } from "@/lib/site";
import { Container, PageHero, SectionHead } from "@/components/page-hero";
import { PillLink } from "@/components/pill-link";
import { LightboxGallery } from "@/components/lightbox-gallery";
import { TulipMark } from "@/components/tornac";

export const metadata: Metadata = {
  title: "Vendégház",
  description:
    "Szállás Hangonyon, Ózd mellett: három egyedi szoba, összesen kilenc férőhely saját fürdővel, konyhával, reggelivel és vacsorával a szomszédos étteremből.",
};

const amenities = [
  { icon: Bath, text: "Mindhárom szobához saját fürdő zuhanyzóval" },
  { icon: Wifi, text: "Wi-Fi a szállás teljes területén és az étteremben" },
  { icon: Tv, text: "Televízió, asztal, székek, megvetett ágy törölközővel" },
  { icon: Refrigerator, text: "Hűtő, mikrohullámú sütő, vízforraló, étkészlet" },
  { icon: Flame, text: "Grillezés, bográcsozás, szalonnasütés a kertben" },
  { icon: Car, text: "Kamerával figyelt, ingyenes belső udvari parkoló" },
];

const facts = [
  { k: "Érkezés", v: "Az érkezés napján 14 órától" },
  { k: "Távozás", v: "A távozás napján 10 óráig. Korai érkezést, késői távozást előre jelezve megoldunk" },
  { k: "Idegenforgalmi adó", v: "200 Ft / fő / éj, csak 18 év felett. Áraink az áfát tartalmazzák, az IFA-t nem" },
  { k: "Kisállat", v: "A szobákban nem helyezhető el, csak az udvaron és a kertben tartózkodhat" },
  { k: "Fizetés", v: "Készpénz vagy bankkártya, a kártyás fizetést kérjük előre jelezni" },
  { k: "Takarítás", v: "Hetente, egy hétnél hosszabb tartózkodásnál ágynemű- és törölközőcserével. Napi takarítás külön kérésre" },
];

export default function Vendeghaz() {
  return (
    <>
      <PageHero
        crumb="Vendégház"
        image="/images/szoba/gerendas-1.jpg"
        alt="A Gerendás szoba három ággyal, mennyezeti gerendákkal és zöld függönyökkel"
        title="Három szoba, kilenc ágy, egy terasz"
        lead="Ébredjen a múlt század nyugalmát idéző, 1735-ös gyökerű Hangonyi Portán. A reggeli és a vacsora egy udvarnyira, a szomszédos étteremben készül."
      >
        <PillLink href={company.phone.href} variant="red" icon={Phone}>
          Szobafoglalás
        </PillLink>
        <PillLink href={company.links.szallas} variant="honey">
          Szabad időpontok
        </PillLink>
      </PageHero>

      <section className="py-20 sm:py-32">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHead title="Két épület egy portán" />
          <div className="space-y-5 text-lg leading-relaxed text-ink-2">
            <p>
              A pizzéria és a vendégház két külön épület, köztük a parkolóból induló út vezet mindkét bejárathoz. A vendégház
              három lakrészének ajtaja egy közös, nem dohányzó teraszról nyílik, minden szobához saját asztal tartozik.
            </p>
            <p>
              A szobákat családi örökségből megőrzött régi használati tárgyak teszik otthonossá. Nagyobb családnak, baráti
              társaságnak a szobák egybenyithatók. A kertben fiatal gyümölcsfák között sátorhely, mobil medence és gyerekfoci
              kapuval, szarvasbőgéskor pedig a portára is behallatszik az erdő.
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-12">
        <Container className="space-y-24 sm:space-y-32">
          {rooms.map((r) => (
            <article key={r.slug} id={r.slug} className="scroll-mt-28">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-end">
                <div>
                  <p className="text-[15px] font-medium tabular-nums text-kuria">
                    {r.guests} fő, {r.beds.toLowerCase()}
                  </p>
                  <h2 className="display mt-2 text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1] text-csoki">{r.name}</h2>
                  <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink-2">{r.summary}</p>
                </div>
                <ul className="space-y-3 text-[16px] leading-relaxed text-ink-2 lg:justify-self-end">
                  {r.details.map((d) => (
                    <li key={d} className="flex gap-3">
                      <TulipMark className="mt-1.5 size-4 shrink-0 text-kuria" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 grid gap-3 sm:grid-cols-[1.6fr_1fr] sm:gap-4">
                <div className="relative aspect-[3/2] overflow-hidden bg-mesz-3 sm:row-span-2 sm:aspect-auto">
                  <Image src={r.photos[0].src} alt={r.photos[0].alt} fill sizes="(min-width: 640px) 60vw, 100vw" className="object-cover" />
                </div>
                {r.photos.slice(1, 3).map((p) => (
                  <div key={p.src} className="relative aspect-[3/2] overflow-hidden bg-mesz-3">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 38vw, 100vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="py-20 sm:py-32">
        <Container>
          <SectionHead title="Ami minden szobában megvan" />
          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mesz-2 text-csoki">
                  <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <p className="pt-2 text-[17px] leading-relaxed text-ink-2">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-ink-3">
            Etetőszék, fürdetőkád, utazóágy és játékok is kérhetők. A terasz szekrényében vasaló, esernyő, varrókészlet,
            takarítóeszközök. A fürdőket külön bojler, a szobákat elektromos fali radiátor fűti.
          </p>
        </Container>
      </section>

      <section>
        <div className="on-dark bg-csoki px-6 py-16 text-krem sm:px-12 sm:py-24 lg:px-16">
          <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
              <SectionHead
                tone="dark"
                title="Foglalás"
                lead="Telefonon, e-mailben, személyesen, vagy a szallas.hu és a booking.com oldalán. Az aktuális szobaárakat a szallas.hu-n találja."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <PillLink href={company.phone.href} variant="red" icon={Phone}>
                  {company.phone.display}
                </PillLink>
                <PillLink href={`mailto:${company.email}?subject=Szobafoglalás`} variant="honey">
                  E-mail
                </PillLink>
              </div>
              <p className="mt-6 text-[15px] text-krem-2">
                Foglalás előtt kérjük, olvassa el a{" "}
                <Link href="/hazirend" className="font-medium text-krem underline underline-offset-4 hover:text-tornac">
                  házirendet
                </Link>
                . Reggelit az előző nap délutánjáig kérjük jelezni.
              </p>
            </div>
            <dl className="divide-y divide-krem/10 border-y border-krem/10">
              {facts.map((f) => (
                <div key={f.k} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-medium text-tornac">{f.k}</dt>
                  <dd className="text-[15px] leading-relaxed text-krem">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <Container>
          <SectionHead
            title="A közös terek"
            lead="A főzőkonyha és az étkező a Cserepes szoba felől nyílik, ide nagyobb társaság is leül."
          />
          <LightboxGallery
            className="mt-12"
            items={[
              { src: "/images/szoba/etkezo.jpg", w: 2400, h: 1603, alt: "Étkező lambériával, piros függönnyel és varrógépasztallal" },
              { src: "/images/szoba/konyha.jpg", w: 2400, h: 1603, alt: "Konyha sárga szekrényekkel" },
              { src: "/images/szoba/kalyha.jpg", w: 2400, h: 1603, alt: "Vaskályha téglafal előtt, régi ajtó" },
              { src: "/images/foto/tornac.jpg", w: 2048, h: 1536, alt: "A faragott tornác a porta udvarán" },
              { src: "/images/szoba/boltives-2.jpg", w: 2400, h: 1603, alt: "Boltíves szoba kályhával" },
              { src: "/images/foto/tornac-virag.jpg", w: 1600, h: 1600, alt: "Sárga virágok a tornác mellvédje előtt" },
            ]}
          />
        </Container>
      </section>
    </>
  );
}
