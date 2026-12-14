/* A lapozható étlap saját oldalai. Szerverkomponensek: a lapozó csak elrendezi őket.
   Minden méret cqw-ben (az oldal szélességének százaléka), így az oldal bármekkora
   méretben, a bélyegképen is ugyanúgy néz ki. */

import { company, kitchen, menu, pizzas } from "@/lib/site";
import {
  beers,
  bookInfo,
  palinka,
  pizzaEn,
  softDrinks,
  spirits,
  toppingTiers,
  wineBits,
  wines,
  type DrinkGroup,
  type DrinkLine,
} from "@/lib/etlap-book";

const ft = (n: number | string) => typeof n === "string" ? n : n.toLocaleString("hu-HU").replace(/\s/g, " ");

/* ---------------------------------------------------------------- vázak */

function Paper({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-[#fbf8f2] px-[9cqw] pb-[6cqw] pt-[9cqw] text-ink">
      <div className="min-h-0 flex-1">{children}</div>
      <div className="mt-[3cqw] flex items-center justify-center gap-[3cqw] text-[2.2cqw] text-ink-3">
        <span className="h-px w-[6cqw] bg-ink/20" />
        <span className="display tabular-nums">{n}</span>
        <span className="h-px w-[6cqw] bg-ink/20" />
      </div>
    </div>
  );
}

function Title({ children, sub }: { children: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="mb-[5cqw]">
      <h3 className="display text-[8.4cqw] leading-[0.95]">{children}</h3>
      {sub && <p className="mt-[1.6cqw] text-[2.4cqw] text-ink-3">{sub}</p>}
      <span className="mt-[3cqw] block h-px w-[10cqw] bg-kuria" />
    </div>
  );
}

function Sub({ children }: { children: React.ReactNode }) {
  return <h4 className="display mb-[2cqw] text-[4.6cqw] leading-none">{children}</h4>;
}

function Leader({ name, price, big = false }: { name: React.ReactNode; price: React.ReactNode; big?: boolean }) {
  return (
    <div className="flex items-baseline gap-[1.6cqw]">
      <span className={big ? "display text-[3.7cqw] leading-tight" : "text-[2.75cqw] leading-snug"}>{name}</span>
      <span aria-hidden="true" className="min-w-[3cqw] flex-1 translate-y-[-0.6cqw] border-b border-dotted border-ink/30" />
      <span className="shrink-0 text-[2.75cqw] tabular-nums text-ink">{price}</span>
    </div>
  );
}

function DrinkRows({ g, compact = false }: { g: DrinkGroup; compact?: boolean }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <Sub>{g.title}</Sub>
        {g.cols && (
          <span className="flex gap-[4cqw] text-[2.2cqw] text-ink-3 tabular-nums">
            <span className="w-[9cqw] text-right">{g.cols[0]}</span>
            <span className="w-[9cqw] text-right">{g.cols[1]}</span>
          </span>
        )}
      </div>
      {g.note && <p className="-mt-[0.8cqw] mb-[1.6cqw] text-[2.3cqw] text-ink-3">{g.note}</p>}
      <ul className={compact ? "space-y-[1.2cqw]" : "space-y-[1.8cqw]"}>
        {g.items.map((d: DrinkLine, i) => (
          <li key={`${d.name}-${i}`}>
            {g.cols ? (
              <div className="flex items-baseline gap-[1.6cqw]">
                <span className="text-[2.75cqw] leading-snug">{d.name}</span>
                <span aria-hidden="true" className="min-w-[3cqw] flex-1 translate-y-[-0.6cqw] border-b border-dotted border-ink/30" />
                <span className="flex shrink-0 gap-[4cqw] text-[2.75cqw] tabular-nums">
                  {d.price.split("|").map((p) => (
                    <span key={p} className="w-[9cqw] text-right">
                      {p}
                    </span>
                  ))}
                </span>
              </div>
            ) : (
              <Leader
                name={
                  compact && d.detail ? (
                    <>
                      {d.name} <span className="text-ink-3">{d.detail}</span>
                    </>
                  ) : (
                    d.name
                  )
                }
                price={d.price}
              />
            )}
            {d.detail && !(compact && !g.cols) && <p className="text-[2.3cqw] leading-snug text-ink-3">{d.detail}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------------- oldalak */

function Cover() {
  return (
    <div className="flex h-full flex-col items-center justify-between bg-csoki px-[10cqw] py-[12cqw] text-center text-krem">
      <p className="smallcaps !text-[2.1cqw] !tracking-[0.4em] text-krem-2">Hangony, 1735</p>
      <div>
        <p className="display text-[17cqw] leading-none text-white">Hangonyi</p>
        <p className="smallcaps mt-[3cqw] !text-[2.2cqw] !tracking-[0.36em] text-krem-2">Pizzéria és vendégház</p>
        <span className="mx-auto mt-[9cqw] block h-px w-[16cqw] bg-tornac" />
        <p className="display mt-[9cqw] text-[9cqw] leading-none text-tornac">Étlap</p>
      </div>
      <p className="text-[2.4cqw] text-krem-2">Hétfő kivételével minden este</p>
    </div>
  );
}

function Welcome() {
  return (
    <Paper n={2}>
      <Title>Isten hozta</Title>
      <div className="space-y-[3.4cqw] text-[2.9cqw] leading-[1.6] text-ink-2">
        <p>
          Hétfő kivételével minden nap à la carte étlappal várjuk, rajta a helyi specialitásokkal és a nemzetközi konyha
          ételeivel. Ételeink közel 90 százaléka minőségi magyar alapanyagból készül.
        </p>
        <p>
          Vállalunk esküvőt, bankettet, ballagást, céges rendezvényt, állófogadást és zenés estet, házon belül és kívül
          egyaránt. Hideg- és frissen sült tálakat előre egyeztetve készítünk, el is visszük.
        </p>
        <p>
          Lekvárjaink és szörpjeink a családi kertek gyümölcseiből, a pultban álló rézüstben főnek. A vendégházban három
          szoba, kilenc férőhely vár.
        </p>
      </div>
      <dl className="mt-[6cqw] grid grid-cols-2 gap-[4cqw] border-t border-ink/15 pt-[4cqw] text-[2.5cqw]">
        <div>
          <dt className="text-ink-3">Konyha</dt>
          <dd className="display mt-[0.6cqw] text-[3.8cqw] tabular-nums">
            {kitchen.open}–{kitchen.close}
          </dd>
        </div>
        <div>
          <dt className="text-ink-3">Házhoz rendelés</dt>
          <dd className="display mt-[0.6cqw] text-[3.8cqw] tabular-nums">{company.phone.display}</dd>
        </div>
      </dl>
    </Paper>
  );
}

function PizzaList({ from, to }: { from: number; to: number }) {
  return (
    <ul className="space-y-[2.6cqw]">
      {pizzas.slice(from, to).map((p) => (
        <li key={p.name}>
          <Leader big name={p.name} price={ft(p.price)} />
          <p className="mt-[0.4cqw] text-[2.5cqw] leading-snug text-ink-2">
            {p.base} alap, {p.desc}
          </p>
          {pizzaEn[p.name] && <p className="text-[2.1cqw] leading-snug text-ink-3">{pizzaEn[p.name]}</p>}
        </li>
      ))}
    </ul>
  );
}

function Pizzas1() {
  return (
    <Paper n={3}>
      <Title sub="32 cm, sajttal megszórva, forintban">Pizzák</Title>
      <PizzaList from={0} to={7} />
    </Paper>
  );
}

function Pizzas2() {
  return (
    <Paper n={4}>
      <PizzaList from={7} to={pizzas.length} />
      <div className="mt-[5cqw] border-t border-ink/15 pt-[3.6cqw]">
        <Sub>Feltétek</Sub>
        <ul className="space-y-[1cqw]">
          {toppingTiers.map((t) => (
            <li key={t.items}>
              <Leader name={t.items} price={t.price} />
            </li>
          ))}
        </ul>
      </div>
    </Paper>
  );
}

function DishList({ title }: { title: string }) {
  const g = menu.find((m) => m.title === title);
  if (!g) return null;
  return (
    <ul className="space-y-[3cqw]">
      {g.items.map((d) => (
        <li key={d.name}>
          <Leader big name={d.name} price={ft(d.price)} />
          <p className="mt-[0.6cqw] text-[2.5cqw] leading-[1.5] text-ink-2">{d.desc}</p>
          {d.note && <p className="text-[2.3cqw] text-kuria">{d.note}</p>}
        </li>
      ))}
    </ul>
  );
}

function Mains() {
  return (
    <Paper n={5}>
      <Title>Leves</Title>
      <DishList title="Leves" />
      <div className="mt-[7cqw]">
        <Title>Sültek</Title>
        <DishList title="Sültek" />
      </div>
    </Paper>
  );
}

function SaladDessert() {
  return (
    <Paper n={6}>
      <Title>Saláta</Title>
      <DishList title="Saláta" />
      <div className="mt-[7cqw]">
        <Title sub="A lekvárokat a Kamrakincsek főzi rézüstben, a készlet erejéig">Desszertek</Title>
        <DishList title="Desszertek" />
      </div>
    </Paper>
  );
}

function Soft() {
  return (
    <Paper n={7}>
      <Title sub="Forintban">Kávé, szörp, üdítő</Title>
      <div className="space-y-[5cqw]">
        {softDrinks.map((g) => (
          <DrinkRows key={g.title} g={g} />
        ))}
      </div>
    </Paper>
  );
}

function BeerWine() {
  return (
    <Paper n={8}>
      <DrinkRows g={beers} compact />
      <div className="mt-[5cqw] border-t border-ink/15 pt-[3.6cqw]">
        <div className="flex items-baseline justify-between">
          <Sub>Borok</Sub>
          <span className="text-[2.75cqw] tabular-nums">800 Ft / dl</span>
        </div>
        <div className="grid grid-cols-2 gap-x-[5cqw] gap-y-[2cqw]">
          {wines.map((w) => (
            <div key={w.kind}>
              <p className="text-[2.3cqw] text-kuria">{w.kind}</p>
              <ul className="mt-[0.4cqw] space-y-[0.8cqw]">
                {w.items.map((i) => (
                  <li key={i.wine} className="text-[2.4cqw] leading-snug">
                    <span className="text-ink">{i.winery}</span>
                    <span className="block text-ink-3">{i.wine}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="mt-[3cqw] space-y-[1.2cqw]">
          {wineBits.map((d) => (
            <li key={d.name}>
              <Leader name={`${d.name}, ${d.detail}`} price={d.price} />
            </li>
          ))}
        </ul>
      </div>
    </Paper>
  );
}

function Palinka() {
  return (
    <Paper n={9}>
      <Title sub="Pálinka, keserű, likőr">Párlatok</Title>
      <div className="space-y-[5cqw]">
        <DrinkRows g={palinka} />
        <DrinkRows g={spirits[0]} compact />
      </div>
    </Paper>
  );
}

function Spirits() {
  return (
    <Paper n={10}>
      <DrinkRows g={spirits[1]} />
      <div className="mt-[7cqw] border-t border-ink/15 pt-[4cqw]">
        <Sub>Haza is viheti</Sub>
        <p className="text-[2.5cqw] leading-[1.55] text-ink-2">
          A Kamrakincsek termékei a pultnál kaphatók, a porta gyümölcsfáiról, saját kézzel.
        </p>
        <dl className="mt-[3cqw] space-y-[2.2cqw] text-[2.5cqw] leading-snug">
          <div>
            <dt className="text-kuria">Lekvárok</dt>
            <dd className="text-ink-2">fenyőtoboz, eper, gyömbéres körte, szilva, szeder, birsalma</dd>
          </div>
          <div>
            <dt className="text-kuria">Szörpök</dt>
            <dd className="text-ink-2">bodzavirág és birsalma, palackozva</dd>
          </div>
          <div>
            <dt className="text-kuria">Párlat</dt>
            <dd className="text-ink-2">Hangonyi Barát, különleges üvegben</dd>
          </div>
        </dl>
      </div>
    </Paper>
  );
}

function Info() {
  return (
    <Paper n={11}>
      <Title>Jó tudni</Title>
      <ul className="space-y-[2.6cqw]">
        {bookInfo.map((t) => (
          <li key={t} className="flex gap-[2.4cqw] text-[2.8cqw] leading-[1.55] text-ink-2">
            <span aria-hidden="true" className="mt-[1.7cqw] h-px w-[3cqw] shrink-0 bg-kuria" />
            {t}
          </li>
        ))}
      </ul>
    </Paper>
  );
}

function Back() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-csoki px-[10cqw] text-center text-krem">
      <p className="display text-[9cqw] leading-[1.05] text-white">Jó étvágyat kíván</p>
      <p className="mt-[3cqw] text-[3cqw] text-krem-2">a Hangonyi Pizzéria csapata</p>
      <span className="mx-auto mt-[8cqw] block h-px w-[14cqw] bg-tornac" />
      <p className="mt-[8cqw] text-[2.5cqw] leading-relaxed text-krem-2">
        {company.address.entrance}
        <br />
        {company.phone.display}
      </p>
    </div>
  );
}

/** Az étlapkönyv oldalai sorrendben: borító, 10 belső oldal, hátlap (páros szám, hogy a hátlap egy lap hátoldala legyen) */
export const menuBookPages: React.ReactNode[] = [
  <Cover key="cover" />,
  <Welcome key="welcome" />,
  <Pizzas1 key="p1" />,
  <Pizzas2 key="p2" />,
  <Mains key="mains" />,
  <SaladDessert key="sd" />,
  <Soft key="soft" />,
  <BeerWine key="bw" />,
  <Palinka key="palinka" />,
  <Spirits key="spirits" />,
  <Info key="info" />,
  <Back key="back" />,
];
