import type { Metadata } from "next";
import Image from "next/image";
import { Container, PageHero, SectionHead } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Környék",
  description:
    "Programok Hangony környékén: a Hangonyi-tó horgászata, túrák a Hármaskereszt-hegyre és a Pogányvári-sziklákhoz, vadászat, lovaglás, Ózd és a Bükk közelsége.",
};

const drives = [
  ["Ózd, Gyártörténeti Emlékpark", "10 perc"],
  ["Arló, Suvadás Liget", "15 perc"],
  ["Uppony", "30 perc"],
  ["Szilvásvárad", "30 perc"],
  ["Bánréve határátkelő", "30 perc"],
  ["Tornalja, Szlovákia", "40 perc"],
  ["Bükkszék", "50 perc"],
  ["Miskolc", "1 óra"],
  ["Eger", "1 óra"],
  ["Aggtelek", "1 óra"],
  ["Bánkút, sípálya", "1 óra"],
  ["Salgótarján", "1 óra 10 perc"],
  ["Budapest", "2 óra 30 perc"],
];

const topics = [
  {
    title: "Horgászat",
    text: "A Hangonyi Sporthorgász-tó az ország egyik legszebb erdei tava: 8 hektár, átlag 1,5 méter mély, a Renteg és a Vermes patak meg több forrás táplálja. A természetes keszeg-, kárász- és sügérállomány mellett ponty, amur, harcsa, csuka, süllő és balin is akad. A tóhoz 400 Ft-ért pizzát is viszünk.",
    img: "/images/foto/to.jpg",
    alt: "A Hangonyi-tó tükre erdős dombok között, ködös reggelen",
  },
  {
    title: "Túrázás és lovaglás",
    text: "A vendégház jó kiindulópont a Hármaskereszt-hegyhez, a Hangonyi-tóhoz és a Pogányvári-sziklákhoz, a portával szomszédos a Csipcsi Vadaspark. Lovagolni és lovaskocsizni a közeli Barát-völgyben lehet, a Karancs, a Medves és a Heves-Borsodi-dombság útjai is elérhetők.",
    img: "/images/foto/legelo.jpg",
    alt: "Juhok legelnek a Hangony feletti domboldalon",
  },
  {
    title: "Vadászat",
    text: "A környék erdeiben hivatásos vadászok kíséretében gímszarvasra, őzre és vaddisznóra lehet vadászni. Szarvasbőgéskor a portára is behallatszik az erdő.",
    img: "/images/foto/kerti-szek.jpg",
    alt: "Fehér kovácsoltvas szék a pajta deszkafala előtt",
  },
];

export default function Kornyek() {
  return (
    <>
      <PageHero
        crumb="Környék"
        image="/images/foto/to.jpg"
        alt="A Hangonyi-tó erdős dombok között"
        title="A Hangonyi-völgy és ami mögötte van"
        lead="Hangony vonzereje a táj: tó, erdők, dombok, és egy legenda szerint Szent István lovát itató forrás a tó közelében."
      />

      <section className="py-20 sm:py-32">
        <Container className="space-y-20 sm:space-y-28">
          {topics.map((t, i) => (
            <div key={t.title} className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
              <div className={`relative aspect-[4/3] overflow-hidden bg-mesz-3 lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={t.img} alt={t.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="lg:col-span-6">
                <h2 className="display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.02] text-csoki">{t.title}</h2>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">{t.text}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section>
        <div className="on-dark bg-csoki px-6 py-16 text-krem sm:px-12 sm:py-24 lg:px-16">
          <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
              <SectionHead
                tone="dark"
                title="Autóval Hangonyból"
                lead="Kirándulásra, városnézésre, télen síelni. Hangonyból ennyi idő alatt ér oda nagyjából."
              />
              <p className="mt-6 text-[15px] leading-relaxed text-krem-2">
                Minden évben október 18-án falunap Hangonyon, gasztronómiai fesztivállal és termelői vásárral. Busszal a
                Borsod Volán járataival érhető el a falu.
              </p>
            </div>
            <dl className="divide-y divide-krem/10 border-y border-krem/10">
              {drives.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 py-3">
                  <dt className="text-krem">{k}</dt>
                  <dd className="shrink-0 font-medium tabular-nums text-tornac">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <div className="h-20 sm:h-32" />
    </>
  );
}
