import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import { company } from "@/lib/site";
import { Container, PageHero, SectionHead } from "@/components/page-hero";
import { PillLink } from "@/components/pill-link";
import { TulipMark } from "@/components/tornac";

export const metadata: Metadata = {
  title: "Kamrakincsek",
  description:
    "Rézüstben főzött lekvárok, házi szörpök és pálinkák a Hangonyi Porta 110 fás gyümölcsöséből. Párlat-, szörp- és lekvárkóstoló program, lekvárfőző hétvége.",
};

const steps = [
  "Hat állomásos kóstolóút a kert legjobb ízeiből és történeteiből",
  "Kúriatúra az 1735-ben épült falak között, a házigazda meséivel",
  "Kézműves párlatok, házi szörpök és lekvárok kóstolója",
  "Saját szedésű, rézüstben főzött termékek, a készlet erejéig",
  "Lovaskocsikázás a faluban",
  "Ebéd vagy vacsora a dupla kereszt-boltíves étteremben",
];

export default function Kamrakincsek() {
  return (
    <>
      <PageHero
        crumb="Kamrakincsek"
        image="/images/foto/szorpok.jpg"
        alt="Házi szörpös palackok sorban egy zöld pad előtt"
        title="Ahol a természet diktálja a receptet"
        lead="A Hangonyi Kamrakincsek falusi vendégasztala: lekvár, szörp és pálinka a porta saját gyümölcséből, saját kézzel."
      >
        <PillLink href={company.links.kamrakincsek} variant="honey">
          A Kamrakincsek oldala
        </PillLink>
      </PageHero>

      <section className="py-20 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
          <div>
            <SectionHead
              title="Negyed hektár, 110 gyümölcsfa"
              lead="A termékek alapanyagát a porta 0,25 hektáros gyümölcsöse adja, kiegészítve egy kis házi konyhakerttel. Itt minden munka saját kézzel történik, a fák gondozásától a szüretig."
            />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
              A lekvár és a szörp egy régi rézüstben kel új életre, amelyet az étterem pultjában ki is állítottunk. A kínálat
              csúcsterméke a különleges üvegbe palackozott Hangonyi Barát párlat.
            </p>
          </div>
          <div className="grid grid-cols-[1.2fr_1fr] gap-4">
            <div className="arch relative aspect-[3/4] overflow-hidden bg-mesz-3">
              <Image src="/images/foto/rezust.jpg" alt="Gyárfás-Tóth Milán a rézüstben kavarja a lekvárt" fill sizes="(min-width: 1024px) 26vw, 55vw" className="object-cover" />
            </div>
            <div className="relative mt-16 aspect-[9/16] overflow-hidden bg-mesz-3">
              <Image src="/images/foto/birsalma.jpg" alt="Érett birsalma a fán" fill sizes="(min-width: 1024px) 20vw, 40vw" className="object-cover" />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-mesz-2 py-20 sm:py-28">
        <Container>
          <SectionHead title="Ami a kamrában van" />
          <dl className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "Lekvárok", v: "Fenyőtoboz, eper, gyömbéres körte, szilva, szeder, birsalma, szegfűszeges-fahéjas birs" },
              { k: "Szörpök", v: "Bodzavirág és birsalma, palackozva" },
              { k: "Befőttek", v: "Birsalmakompót és házi vegyes vágott a kert káposztájából és répájából" },
              { k: "Párlatok", v: "Házi pálinkák, élükön a Hangonyi Barát párlattal" },
            ].map((x) => (
              <div key={x.k} className="border-t border-csoki/30 pt-4">
                <dt className="display text-2xl text-csoki">{x.k}</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{x.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-2xl text-[15px] leading-relaxed text-ink-3">
            A termékek személyesen vásárolhatók Hangonyon, a Rákóczi út 95. alatti vendégasztalnál. Az aktuális kínálatot és árakat
            a Kamrakincsek oldalán találja. A lekvárok az étlapon is szerepelnek, az óriás palacsintában.
          </p>
          <div className="mt-8">
            <PillLink href={company.links.kamrakincsekArlista}>Termékek és árak</PillLink>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHead
              title="Párlat-, szörp- és lekvárkóstoló"
              lead="Egy porta, ahol közel 300 év történetét a házigazda meséli el. Családoknak, baráti társaságoknak, kollégáknak, 6-tól 45 főig."
            />
            <p className="mt-6 text-[17px] leading-relaxed text-ink-2">
              Kis létszámnál étlapról választhatnak, csoportoknak négyszemélyes bőséges tálakkal terítünk. Miskolcról és Egerből
              is könnyen elérhető hétvégi vagy délutáni program.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink href={company.links.kostoloProgram} variant="dark">
                Programterv és foglalás
              </PillLink>
              <PillLink href={company.phone.href} variant="light" icon={Phone} className="text-ink">
                Telefonon
              </PillLink>
            </div>
          </div>
          <ol className="relative space-y-0 border-l border-csoki/20 pl-8">
            {steps.map((s, i) => (
              <li key={s} className="relative pb-7 last:pb-0">
                <span className="absolute -left-[45px] top-0 flex size-8 items-center justify-center rounded-full bg-csoki text-sm font-medium tabular-nums text-krem">
                  {i + 1}
                </span>
                <p className="pt-1 text-[17px] leading-relaxed text-ink">{s}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <div className="on-dark grid overflow-hidden bg-csoki text-krem lg:grid-cols-2">
          <div className="relative min-h-[360px] lg:min-h-[560px]">
            <Image src="/images/foto/milan-palinka.jpg" alt="Gyárfás-Tóth Milán pálinkát tölt a kóstolópoharakba" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex items-center px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
            <div>
              <h2 className="display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.02]">Hagyományőrző lekvárfőző hétvége</h2>
              <p className="mt-5 text-lg leading-relaxed text-krem-2">
                Kétéjszakás falusi élménycsomag a vendégházban, a rézüstös lekvárfőzés hagyománya köré szervezve. A programról
                és a szabad időpontokról telefonon adunk részletes tájékoztatást.
              </p>
              <ul className="mt-6 space-y-3 text-[16px] text-krem">
                <li className="flex gap-3">
                  <TulipMark className="mt-1 size-4 shrink-0 text-tornac" />
                  Szállás a Hangonyi Pizzéria Vendégházában
                </li>
                <li className="flex gap-3">
                  <TulipMark className="mt-1 size-4 shrink-0 text-tornac" />
                  Részletek és időpontok egyeztetése telefonon
                </li>
              </ul>
              <div className="mt-8">
                <PillLink href={company.phone.href} variant="red" icon={Phone}>
                  {company.phone.display}
                </PillLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
