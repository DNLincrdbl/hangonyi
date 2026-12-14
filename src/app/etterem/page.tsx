import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, Phone } from "lucide-react";
import { company } from "@/lib/site";
import { Container, PageHero, SectionHead } from "@/components/page-hero";
import { PillLink } from "@/components/pill-link";
import { HoursTable } from "@/components/hours-table";
import { TulipMark } from "@/components/tornac";
import { LightboxGallery } from "@/components/lightbox-gallery";

export const metadata: Metadata = {
  title: "Étterem",
  description:
    "Dupla kereszt-boltíves étterem 1735-ös falak között, pince-taverna, teraszok a fűzfa alatt. A la carte, rendezvények, esküvők, hidegtálak Hangonyon.",
};

const spaces = [
  {
    title: "A boltíves terem",
    text: "A ritka, dupla kereszt-boltozatú teremben a család örökségéből megőrzött és gondosan gyűjtött múlt századi régiségek között ül. A falak 1735 óta állnak, a hangulat innen jön.",
    img: "/images/foto/boltiv-kandallo.jpg",
    w: 2800,
    h: 1870,
    alt: "A boltíves terem kandallóval, régi rádióval és hímzett terítőkkel",
  },
  {
    title: "A taverna",
    text: "A terem alatti egykori pince fahordóival és rézplakettjeivel kicsit lazább, de ugyanolyan meghitt. A falakon Hangony és Ózd múltja. Születésnapoknak, családi és céges összejöveteleknek ad helyet, és ha fent rendezvény van, valószínűleg itt foglal helyet.",
    img: "/images/foto/taverna.jpg",
    w: 2048,
    h: 1536,
    alt: "A pince-taverna boltíve alatt hosszú faasztal, hordók és pálmák",
  },
  {
    title: "Teraszok",
    text: "Nyáron a fedett, nem dohányzó terasz a boltívek és régiségek világát viszi tovább. Mellette két alsó, téglával kirakott terasz: az egyik kitekerhető napernyővel, a másik a fűzfa alatt, amely esküvőkön tánctérnek is berendezhető.",
    img: "/images/foto/terasz.jpg",
    w: 2048,
    h: 1536,
    alt: "Fedett terasz faasztalokkal, a háttérben a vörös falú porta",
  },
];

const gallery = [
  { src: "/images/foto/boltiv-terem.jpg", w: 2800, h: 1870, alt: "Terített asztalok a boltíves teremben" },
  { src: "/images/foto/boltiv-fulke.jpg", w: 1600, h: 2395, alt: "Boltíves fülke hosszú asztallal" },
  { src: "/images/foto/homlokzat.jpg", w: 2048, h: 1149, alt: "A pizzéria vörös homlokzata naplementében" },
  { src: "/images/foto/foglalt.jpg", w: 2400, h: 1603, alt: "Foglalt tábla egy terített asztalon" },
  { src: "/images/foto/fuzfa.jpg", w: 2048, h: 1536, alt: "Vendégek a fűzfa alatti teraszon" },
  { src: "/images/foto/tornac.jpg", w: 2048, h: 1536, alt: "Faragott tornác tulipános mellvéddel" },
  { src: "/images/foto/tesztagolyo.jpg", w: 2400, h: 1603, alt: "Spenótos tésztagolyó a vágódeszkán" },
  { src: "/images/foto/boltiv-asztal.jpg", w: 2000, h: 1336, alt: "Hosszú asztal a boltív alatt" },
  { src: "/images/foto/kerti-szek.jpg", w: 1600, h: 2395, alt: "Fehér kovácsoltvas szék a pajta deszkafala előtt" },
];

export default function Etterem() {
  return (
    <>
      <PageHero
        crumb="Étterem"
        image="/images/foto/homlokzat.jpg"
        alt="A Hangonyi Pizzéria vörös homlokzata naplementében, a falon a kalligrafikus felirat"
        position="70% 45%"
        title="Inkább ékszerdoboz, mint skanzen"
        lead="Hétfő kivételével minden este a la carte étlappal várjuk a betérőket egy 1735-ben épült kúria boltívei alatt."
      >
        <PillLink href={company.phone.href} variant="red" icon={Phone}>
          Asztalfoglalás
        </PillLink>
        <PillLink href="/etlap" variant="honey" icon={BookOpen}>
          Étlap
        </PillLink>
      </PageHero>

      <section className="py-20 sm:py-32">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHead title="Egy fiatal szakács gyerekkori álma" />
          <div className="space-y-5 text-lg leading-relaxed text-ink-2">
            <p>
              A Hangonyi Porta első különálló egysége az étterem. Múltja 1735-ig és a Somoskeöy nemesi családig vezethető
              vissza. A felújításkor a falakból jellegzetes, könnyű, lyukacsos mésztufa kövek kerültek elő, az elpusztult
              hangonyi pálos kolostor fennmaradt kövei.
            </p>
            <p>
              A pizzák nem a divatos nápolyi vonalat követik. A 2009-es nyitás óta a helyi és betérő vendégek ötletei,
              visszajelzései formálták őket egyedivé. Időszakosan helyi különlegességek is feltűnnek: saját érlelésű marhasteak
              a helyi gazdaság húsából, érlelt szárított basturma, sous-vide eljárással készült omlós szarvas.
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-32">
        <Container className="space-y-20 sm:space-y-28">
          {spaces.map((s, i) => (
            <div key={s.title} className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
              <div className={`relative overflow-hidden bg-mesz-3 lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={s.img} alt={s.alt} width={s.w} height={s.h} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[4/3] w-full object-cover" />
              </div>
              <div className="lg:col-span-5">
                <h2 className="display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.02] text-csoki">{s.title}</h2>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">{s.text}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section>
        <div className="on-dark bg-csoki px-6 py-16 text-krem sm:px-12 sm:py-24 lg:px-16">
          <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <SectionHead
              tone="dark"
              title="Rendezvények a porta minden zugában"
              lead="Esküvő, bankett, ballagás, céges rendezvény, állófogadás, zenés est. Házon belül és házon kívül is megoldjuk."
            />
            <ul className="space-y-5 text-[17px] leading-relaxed text-krem">
              {[
                "Bőséges hidegtálak és frissen sült tálak előzetes egyeztetéssel, az étteremben vagy házhoz szállítva",
                "Menüs étkezés előre egyeztetve, hat főtől kérjük jelezni az étkezési igényt",
                "Nyitvatartáson kívüli időpontot a két nappal korábban jelzett kérésekhez igyekszünk igazítani",
                "Terem, pince, kis és nagy terasz, a vendégház rendezvényterme, igény szerint a fűzfa alatti tánctér",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <TulipMark className="mt-1.5 size-4 shrink-0 text-tornac" />
                  {t}
                </li>
              ))}
              <li className="pt-4">
                <PillLink href={company.phone.href} variant="honey" icon={Phone}>
                  Egyeztessünk
                </PillLink>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHead
              title="Mikor jöjjön"
              lead="Asztalt foglalni ajánlott, személyesen vagy telefonon. A lefoglalt asztalt a megbeszélt időpont után legfeljebb 30 percig tartjuk."
            />
            <div className="mt-8 bg-mesz-2 p-6 text-[15px] leading-relaxed text-ink-2">
              <p className="font-medium text-csoki">Jó tudni</p>
              <ul className="mt-2 space-y-1.5">
                <li>Féladagot nem készítünk</li>
                <li>Allergénekről kérdezze a tulajdonost</li>
                <li>Fizetés készpénzzel, bankkártyával vagy SZÉP-kártyával, kártyás fizetést előre jelezve</li>
                <li>Az étterem és udvara kamerával őrzött terület</li>
              </ul>
            </div>
          </div>
          <HoursTable showHolidays />
        </Container>
      </section>

      <section className="pb-20 sm:pb-32">
        <Container>
          <SectionHead title="Képek a portáról" />
          <LightboxGallery items={gallery} className="mt-12" />
        </Container>
      </section>
    </>
  );
}
