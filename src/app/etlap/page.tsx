import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { company, drinks, extras, menu, boxPrice } from "@/lib/site";
import { Container, PageHero, SectionHead } from "@/components/page-hero";
import { PillLink } from "@/components/pill-link";
import { PizzaBuilder } from "@/components/pizza-builder";
import { MenuFlipbook } from "@/components/menu-flipbook";
import { menuBookPages } from "@/components/menu-pages";

export const metadata: Metadata = {
  title: "Étlap",
  description:
    "Tizenhárom hangonyi pizza 32 cm-es méretben, sültek, saláta, házi rétes és rézüstben főzött lekváros palacsinta. Feltétek, italok, tájékoztató árak.",
};

const ft = (n: number | string) => (typeof n === "number" ? `${n.toLocaleString("hu-HU").replace(/ /g, " ")} Ft` : n);

function Row({ name, desc, price, note }: { name: string; desc?: string; price: number | string; note?: string }) {
  return (
    <li className="py-5">
      <div className="flex items-baseline gap-3">
        <h3 className="text-lg font-medium text-csoki">{name}</h3>
        <span aria-hidden="true" className="flex-1 translate-y-[-4px] border-b border-dotted border-csoki/25" />
        <span className="font-medium tabular-nums text-csoki">{ft(price)}</span>
      </div>
      {desc && <p className="mt-1 max-w-[60ch] text-[15px] leading-relaxed text-ink-2">{desc}</p>}
      {note && <p className="mt-1 text-sm text-kuria">{note}</p>}
    </li>
  );
}

export default function Etlap() {
  const tiers = [...new Set(extras.map((e) => e.price))];
  return (
    <>
      <PageHero
        crumb="Étlap"
        image="/images/foto/boltiv-asztal.jpg"
        alt="Hosszú terített asztal a boltíves teremben"
        title="Étlap"
        lead="A helyi specialitások és a nemzetközi konyha ételei. A konyha 17 és 21 óra között főz, az utolsó rendelés 20:45-kor."
      >
        <PillLink href="#lapozo" variant="red">
          Lapozható étlap
        </PillLink>
      </PageHero>

      <section aria-labelledby="pizzak">
        <div className="on-dark bg-csoki text-krem">
          <Container className="py-16 sm:py-24">
            <h2 id="pizzak" className="display text-[clamp(2.1rem,4.6vw,4rem)] leading-[1.02]">
              Pizzák, 32 cm
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-krem-2">
              Mind sajttal megszórva, fűszeres paradicsomos vagy tejfölös alapon. Válassz egyet, tegyél rá, amit szeretnél.
            </p>
            <div className="mt-12">
              <PizzaBuilder />
            </div>
            <div className="mt-16 border-t border-krem/10 pt-10">
              <h3 className="display text-2xl text-white">Feltétek</h3>
              <dl className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                {tiers.map((p) => (
                  <div key={p}>
                    <dt className="font-medium tabular-nums text-krem">{ft(p)}</dt>
                    <dd className="text-[15px] text-krem-2">
                      {extras
                        .filter((e) => e.price === p)
                        .map((e) => e.label.toLowerCase())
                        .join(", ")}
                    </dd>
                  </div>
                ))}
                <div>
                  <dt className="font-medium tabular-nums text-krem">300 Ft</dt>
                  <dd className="text-[15px] text-krem-2">ketchup, majonéz, mustár</dd>
                </div>
                <div>
                  <dt className="font-medium tabular-nums text-krem">{ft(boxPrice)}</dt>
                  <dd className="text-[15px] text-krem-2">pizzadoboz vagy elviteles habdoboz</dd>
                </div>
              </dl>
            </div>
          </Container>
        </div>
      </section>

      <section id="lapozo" className="on-dark scroll-mt-20 border-t border-krem/10 bg-csoki py-20 text-krem sm:py-28" aria-labelledby="lapozo-cim">
        <Container>
          <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <h2 id="lapozo-cim" className="display text-balance text-[clamp(2.4rem,4.8vw,4.4rem)] leading-[1.02] text-white">
              Lapozza át, ahogy az asztalon
            </h2>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-krem-2">
              A teljes étel- és itallap egy kötetben. Kattintson egy oldalra, húzza el ujjal, vagy lapozzon a nyilakkal.
            </p>
          </div>
          <div className="-mx-6 sm:mx-0">
            <MenuFlipbook pages={menuBookPages} />
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {menu.map((g) => (
            <div key={g.title}>
              <h2 className="display border-b-2 border-csoki pb-3 text-3xl text-csoki">{g.title}</h2>
              <ul className="divide-y divide-csoki/10">
                {g.items.map((d) => (
                  <Row key={d.name} {...d} />
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-mesz-2 py-20 sm:py-28">
        <Container>
          <SectionHead
            title="Italok"
            lead="A szörp a saját kertünk bodzavirágából és fenyőtobozából, a pultban álló rézüstben készül. A teljes itallapot a PDF-ben találja."
          />
          <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {drinks.map((g) => (
              <div key={g.title}>
                <h3 className="text-lg text-csoki">{g.title}</h3>
                <ul className="mt-3 divide-y divide-csoki/10">
                  {g.items.map((d) => (
                    <li key={d.name} className="py-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-medium text-ink">{d.name}</span>
                        <span className="shrink-0 text-[15px] font-medium tabular-nums text-ink">{d.price}</span>
                      </div>
                      {d.detail && <p className="text-sm text-ink-3">{d.detail}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 className="display text-3xl text-csoki">Az árakról</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
              Áraink tájékoztató jellegűek, nem minden esetben naprakészek, a változtatás jogát fenntartjuk. Az étlapon szereplő
              árakat 5% adó terheli, az elviteles rendeléseket 27% áfa. Vendéglátó egységünk elsősorban étteremként működik,
              másodsorban szállást ad, harmadsorban elvitelre is értékesít.
            </p>
          </div>
          <div className=" bg-white p-6 ring-1 ring-csoki/8 sm:p-8">
            <h2 className="display text-2xl text-csoki">Rendelés telefonon</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-2">
              Hétfő kivételével 17 és 21 óra között. Az ételeket a konyhára érkezés sorrendjében készítjük, az előre egyeztetett
              rendeléseket szívesen fogadjuk.
            </p>
            <div className="mt-6">
              <PillLink href={company.phone.href} variant="red" icon={Phone}>
                {company.phone.display}
              </PillLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
