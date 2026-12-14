import Image from "next/image";
import Link from "next/link";
import { company, delivery, kitchen, rooms } from "@/lib/site";
import { Container } from "@/components/page-hero";
import { PillLink } from "@/components/pill-link";
import { OpenBadge } from "@/components/open-badge";
import { PizzaBuilder } from "@/components/pizza-builder";
import { HoursTable } from "@/components/hours-table";
import { MapEmbed } from "@/components/map-embed";

const houses = [
  {
    href: "/etterem",
    title: "Étterem",
    text: "Dupla kereszt-boltíves terem, pince-taverna és két téglaburkolatú terasz. Hétfő kivételével minden este à la carte.",
    img: "/images/foto/boltiv-fulke.jpg",
    alt: "Boltíves fülke terített asztallal a pizzéria termében",
    link: "Az étterem",
  },
  {
    href: "/vendeghaz",
    title: "Vendégház",
    text: "Három egyedi szoba, összesen kilenc férőhely, saját fürdővel és konyhával. A vacsora egy udvarnyira van.",
    img: "/images/szoba/boltives-ajto.jpg",
    alt: "Faragott régi ajtókeret, mögötte a Boltíves szoba",
    link: "A szobák",
  },
  {
    href: "/kamrakincsek",
    title: "Kamrakincsek",
    text: "Rézüstben főzött lekvár, házi szörp és pálinka a porta 110 gyümölcsfájáról, kóstolóprogrammal.",
    img: "/images/foto/rezust.jpg",
    alt: "Gyárfás-Tóth Milán rézüstben kavarja a lekvárt a vörös fal előtt",
    link: "A kamra",
  },
];

/** Szöveges link vékony aláhúzással */
function TextLink({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 py-2 text-[15px] tracking-[0.02em] ${dark ? "text-krem" : "text-ink"}`}
    >
      <span className={`h-px w-8 transition-[width] duration-500 group-hover:w-12 ${dark ? "bg-tornac" : "bg-kuria"}`} />
      {children}
    </Link>
  );
}

export default function Home() {
  return (
    <>
      {/* ------------------------------------------------------------ HERO */}
      <section className="on-dark relative isolate flex h-[100svh] min-h-[640px] items-end overflow-hidden bg-csoki text-krem">
        <Image
          data-hero-image
          src="/images/hero/boltiv-est.jpg"
          alt="A pizzéria kereszt-boltíves terme este, a háttérben égő kandallóval"
          fill
          priority
          sizes="100vw"
          className="hero-zoom -z-20 object-cover object-[50%_40%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(20,16,13,0.94)_0%,rgba(20,16,13,0.62)_36%,rgba(20,16,13,0.12)_66%,rgba(20,16,13,0.6)_100%)]"
        />
        <Container className="hero-rise max-w-[1480px] pb-10 sm:pb-14">
          <h1 className="display max-w-[11ch] text-[clamp(3.4rem,9.2vw,10rem)] leading-[0.92] text-white">
            Kézműves pizza <span className="whitespace-nowrap">1735-ös</span> falak között
          </h1>
          <div className="mt-10 grid gap-8 border-t border-krem/20 pt-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-lg text-pretty text-lg leading-relaxed text-krem/90">
              Boltíves terem, három szobás vendégház és rézüstben főzött lekvár egy hangonyi portán. Hétfő kivételével minden
              este várjuk.
            </p>
            <div className="flex flex-wrap gap-3">
              <PillLink href={company.phone.href} variant="red">
                Asztalfoglalás
              </PillLink>
              <PillLink href="/etlap" variant="honey">
                Étlap
              </PillLink>
            </div>
          </div>
          <div className="mt-8 hidden flex-wrap items-center gap-x-10 gap-y-2 text-sm text-krem-2 sm:flex">
            <OpenBadge tone="dark" />
            <span>
              Konyha {kitchen.open}–{kitchen.close}
            </span>
            <span>{company.address.entrance}</span>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- A PORTA */}
      <section className="py-24 sm:py-36">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-24">
            <div>
              <p className="display text-pretty text-[clamp(1.9rem,3.6vw,3.3rem)] leading-[1.14] text-ink">
                A Somoskeöy nemesi család egykori kúriájában főzünk, a szomszéd épületben szállást adunk, a kertben pedig 110
                gyümölcsfa termi a lekvárnak valót.
              </p>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-2">
                Egyes vendégeink szerint a hely inkább ékszerdoboz, mint skanzen. Ezt döntse el ön.
              </p>
              <div className="mt-8">
                <TextLink href="/tortenetunk">A ház története</TextLink>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[460px]">
              <div className="arch relative aspect-[2/3] overflow-hidden bg-mesz-3">
                <Image
                  src="/images/foto/boltiv-fulke.jpg"
                  alt="Boltíves fülke terített asztallal, a falon lámpa"
                  fill
                  sizes="(min-width: 1024px) 34vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------- HÁROM HÁZ */}
      <section className="border-t border-csoki/10 py-24 sm:py-32">
        <Container>
          <h2 className="display text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] text-ink">Egy porta, három ház</h2>
          <ul className="mt-16 grid gap-14 md:grid-cols-3 md:gap-8 lg:gap-12">
            {houses.map((h, i) => (
              <li key={h.href} className={i === 1 ? "md:mt-24" : ""}>
                <Link href={h.href} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-mesz-3">
                    <Image
                      src={h.img}
                      alt={h.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <h3 className="display mt-7 text-4xl text-ink">{h.title}</h3>
                  <p className="mt-3 max-w-sm text-pretty leading-relaxed text-ink-2">{h.text}</p>
                  <span className="mt-4 inline-flex items-center gap-3 text-[15px] tracking-[0.02em] text-ink">
                    <span className="h-px w-8 bg-kuria transition-[width] duration-500 group-hover:w-12" />
                    {h.link}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ------------------------------------------------------- A KONYHA */}
      <section className="on-dark bg-csoki py-24 text-krem sm:py-36" aria-labelledby="konyha-cim">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
            <div className="relative">
              <div className="relative aspect-[2/3] overflow-hidden bg-csoki-2 lg:sticky lg:top-28">
                <Image
                  src="/images/foto/raviolo.jpg"
                  alt="Kézzel töltött zöld tészta sorakozik a fémpulton, a háttérben tésztagép"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:py-8">
              <h2 id="konyha-cim" className="display text-balance text-[clamp(2.4rem,4.8vw,4.4rem)] leading-[1.02] text-white">
                A HÍR-védjegyes hangonyi begyerő
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-krem-2">
                Házi burgonyás tészta friss túróval és tejföllel. A krumplit Hangony község a saját mintakertjében termeli meg, a
                recept a falué, mi csak hűen főzzük.
              </p>
              <ul className="mt-10 border-t border-krem/12">
                {[
                  "Ételeink közel 90 százaléka minőségi magyar alapanyagból készül",
                  "Időszakosan saját érlelésű marhasteak, házi basturma és sous-vide szarvas",
                  "Az almásrétes almája a porta negyed hektáros gyümölcsöséből jön",
                ].map((t) => (
                  <li key={t} className="border-b border-krem/12 py-5 text-[17px] leading-relaxed text-krem">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <PillLink href="/etlap" variant="honey">
                  A teljes étlap
                </PillLink>
              </div>
            </div>
          </div>

          <div className="mt-24 border-t border-krem/12 pt-20 sm:mt-32 sm:pt-28">
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
              <h2 id="pizza-cim" className="display text-balance text-[clamp(2.4rem,4.8vw,4.4rem)] leading-[1.02] text-white">
                Tizenhárom pizza, egyik sem nápolyi
              </h2>
              <p className="max-w-xl text-pretty text-lg leading-relaxed text-krem-2">
                2009 óta a vendégek ötleteiből formáljuk őket hangonyivá: fűszeres paradicsomos vagy tejfölös alapon, sajttal
                megszórva, 32 centis méretben. Rakja össze a sajátját, és hívjon minket.
              </p>
            </div>
            <div className="mt-16">
              <PizzaBuilder />
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------- BOLTÍVES TEREM */}
      <section className="on-dark relative isolate flex min-h-[90svh] items-end overflow-hidden bg-csoki text-krem">
        <Image
          src="/images/foto/boltiv-terem.jpg"
          alt="A pizzéria dupla kereszt-boltíves terme terített asztalokkal és kandallóval"
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(20,16,13,0.92)_0%,rgba(20,16,13,0.45)_45%,rgba(20,16,13,0.05)_75%)]"
        />
        <Container className="pb-14 pt-40 sm:pb-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="display max-w-4xl text-balance text-[clamp(2.4rem,5.6vw,5.4rem)] leading-[1] text-white">
                Esküvő, ballagás, céges vacsora a boltívek alatt
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-krem/90">
                Rendezvényt házon belül és házon kívül is vállalunk. Hideg- és sülttálakat előre egyeztetve készítünk, el is
                visszük az ünneplő családhoz.
              </p>
            </div>
            <PillLink href="/etterem" variant="honey" className="justify-self-start">
              Termek és teraszok
            </PillLink>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------- VENDÉGHÁZ */}
      <section className="py-24 sm:py-36">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <h2 className="display text-balance text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] text-ink">
                Ébredjen a múlt század nyugalmában
              </h2>
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2">
                A vendégház három szobája egy közös teraszról nyílik. Nagyobb társaságnak egybenyitjuk őket, reggelit és vacsorát a
                szomszédból hozunk.
              </p>
            </div>
            <TextLink href="/vendeghaz">Minden szoba</TextLink>
          </div>
          <ul className="mt-16 grid gap-14 md:grid-cols-3 md:gap-8">
            {rooms.map((r) => (
              <li key={r.slug}>
                <Link href={`/vendeghaz#${r.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-mesz-3">
                    <Image
                      src={r.photos[0].src}
                      alt={r.photos[0].alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-csoki/12 pb-4">
                    <h3 className="display text-3xl text-ink">{r.name}</h3>
                    <p className="text-[15px] tabular-nums text-ink-3">{r.guests} fő</p>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{r.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------------------------------------------------- KAMRAKINCSEK */}
      <section className="bg-mesz-2">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[480px] lg:min-h-[760px]">
            <Image
              src="/images/foto/lekvarok.jpg"
              alt="Házi lekváros üvegek sorban, kézzel írt címkével"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex items-center px-6 py-20 sm:px-12 sm:py-28 lg:px-20">
            <div className="max-w-xl">
              <h2 className="display text-balance text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[1.02] text-ink">
                A kamránk is kincseket rejt
              </h2>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-ink-2">
                Minden munka saját kézzel történik a gyümölcsfák gondozásától a szüretig. A lekvár a pultban kiállított régi
                rézüstben fő, a kínálat csúcsa a különleges üvegbe töltött Hangonyi Barát párlat.
              </p>
              <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-csoki/12 pt-8 sm:grid-cols-2">
                {[
                  ["Lekvárok", "Fenyőtoboz, eper, gyömbéres körte, szilva, szeder, birsalma"],
                  ["Szörpök", "Bodzavirág és birsalma, palackozva"],
                  ["Kóstolóprogram", "Hat állomás, kúriatúra, lovaskocsikázás, ebéd vagy vacsora"],
                  ["Lekvárfőző hétvége", "Kétéjszakás falusi élménycsomag a vendégházban"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="display text-xl text-ink">{k}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap gap-3">
                <PillLink href="/kamrakincsek">Kamrakincsek</PillLink>
                <PillLink href={company.links.kamrakincsekArlista} variant="light" className="text-ink">
                  Termékek és árak
                </PillLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ RENDELÉS, ELÉRHETŐSÉG */}
      <section className="py-24 sm:py-36" aria-labelledby="rendeles-cim">
        <Container>
          <div className="max-w-3xl">
            <h2 id="rendeles-cim" className="display text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] text-ink">
              Házhoz is visszük
            </h2>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2">
              Pizzarendelést hétfő kivételével 17 és 21 óra között veszünk fel telefonon. Az ételeket a konyhára érkezés sorrendjében
              készítjük, az elviteles rendeléseket is.
            </p>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr_1.1fr] lg:gap-10">
            <div>
              <h3 className="display border-b border-csoki/25 pb-4 text-3xl text-ink">Kiszállítás</h3>
              <ul className="divide-y divide-csoki/10">
                {delivery.map((d) => (
                  <li key={d.place} className="py-4">
                    <p className="text-ink">{d.place}</p>
                    <p className="mt-0.5 text-[15px] text-ink-2">{d.rule}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-3">
                Fizetés készpénzzel vagy bankkártyával. A kártyás fizetést kérjük, előre jelezze.
              </p>
            </div>
            <HoursTable />
            <MapEmbed className="min-h-[480px]" />
          </div>
        </Container>
      </section>
    </>
  );
}
