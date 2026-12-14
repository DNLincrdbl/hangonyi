"use client";

import { useMemo, useState } from "react";
import { Check, Phone, Plus } from "lucide-react";
import { boxPrice, company, extras, pizzas, type Topping } from "@/lib/site";
import { PizzaArt } from "./pizza-art";

const ft = (n: number) => `${n.toLocaleString("hu-HU").replace(/ /g, " ")} Ft`;

/** Pizzaasztal: válassz pizzát, tegyél rá feltétet, és látod a végösszeget */
export function PizzaBuilder() {
  const [idx, setIdx] = useState(5);
  const [added, setAdded] = useState<Topping[]>([]);
  const [takeaway, setTakeaway] = useState(false);
  const pizza = pizzas[idx];

  const toggle = (t: Topping) => setAdded((a) => (a.includes(t) ? a.filter((x) => x !== t) : [...a, t]));
  const choose = (i: number) => {
    setIdx(i);
    setAdded([]);
  };

  const extraSum = useMemo(
    () => added.reduce((s, t) => s + (extras.find((e) => e.id === t)?.price ?? 0), 0),
    [added],
  );
  const toppings = [...pizza.toppings, ...added.filter((t) => !pizza.toppings.includes(t))];
  const total = pizza.price + extraSum + (takeaway ? boxPrice : 0);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
      {/* a pizza */}
      <div className="lg:sticky lg:top-32 lg:self-start">
        <div className="mx-auto w-full max-w-[520px]">
          <PizzaArt base={pizza.base} toppings={toppings} className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]" />
        </div>
        <div className="mx-auto max-w-[560px] mt-6 border border-krem/12 bg-csoki-2 p-5 sm:p-7">
          <div className="flex items-baseline justify-between gap-4">
            <p className="display text-2xl text-krem">{pizza.name}</p>
            <p className="display text-3xl tabular-nums text-tornac" aria-live="polite">
              {ft(total)}
            </p>
          </div>
          <p className="mt-1 text-sm text-krem-2">
            {pizza.base} alap, {pizza.desc}
            {added.length > 0 && <>, plusz {added.map((t) => extras.find((e) => e.id === t)?.label.toLowerCase()).join(", ")}</>}
          </p>
          <label className="mt-4 flex cursor-pointer items-center gap-3 text-[15px] text-krem">
            <input
              type="checkbox"
              checked={takeaway}
              onChange={(e) => setTakeaway(e.target.checked)}
              className="size-5 accent-[var(--color-tornac)]"
            />
            Elvitelre, dobozban (+{ft(boxPrice)})
          </label>
          <a
            href={company.phone.href}
            className="mt-5 flex h-12 items-center justify-center gap-2 bg-tornac text-[15px] font-medium tracking-[0.02em] text-csoki transition-colors hover:bg-krem"
          >
            <Phone className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
            Rendelés: {company.phone.display}
          </a>
          <p className="mt-3 text-xs leading-relaxed text-krem-2">
            Tájékoztató árak az étlap alapján. Rendelést hétfő kivételével 17 és 21 óra között veszünk fel.
          </p>
        </div>
      </div>

      {/* választás */}
      <div>
        <fieldset>
          <legend className="display text-xl text-tornac">Válassz pizzát</legend>
          <ul className="mt-3 divide-y divide-krem/10 border-y border-krem/10">
            {pizzas.map((p, i) => {
              const on = i === idx;
              return (
                <li key={p.name}>
                  <label
                    className={`group -mx-3 flex cursor-pointer items-start gap-4 px-3 py-3.5 transition-colors ${
                      on ? "bg-krem/8" : "hover:bg-krem/5"
                    }`}
                  >
                    <input type="radio" name="pizza" checked={on} onChange={() => choose(i)} className="sr-only" />
                    <span
                      aria-hidden="true"
                      className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full ring-2 transition-colors ${
                        on ? "bg-tornac ring-tornac" : "ring-krem/30 group-hover:ring-krem/60"
                      }`}
                    >
                      {on && <span className="size-2 rounded-full bg-csoki" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline gap-3">
                        <span className={`display text-xl ${on ? "text-tornac" : "text-krem"}`}>{p.name}</span>
                        <span aria-hidden="true" className="flex-1 translate-y-[-4px] border-b border-dotted border-krem/25" />
                        <span className="font-medium tabular-nums text-krem">{ft(p.price)}</span>
                      </span>
                      <span className="mt-0.5 block text-[15px] leading-snug text-krem-2">
                        {p.base} alap, {p.desc}
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <fieldset className="mt-10">
          <legend className="display text-xl text-tornac">Tegyél rá még valamit</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {extras.map((e) => {
              const on = added.includes(e.id);
              const has = pizza.toppings.includes(e.id);
              return (
                <button
                  key={e.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(e.id)}
                  className={`inline-flex h-11 items-center gap-2 rounded-[2px] pl-3 pr-4 text-[15px] font-medium transition-colors ${
                    on ? "bg-tornac text-csoki" : "bg-krem/8 text-krem ring-1 ring-krem/12 hover:bg-krem/14"
                  }`}
                >
                  {on ? (
                    <Check className="size-4" strokeWidth={2.25} aria-hidden="true" />
                  ) : (
                    <Plus className="size-4 opacity-70" strokeWidth={2} aria-hidden="true" />
                  )}
                  {e.label}
                  {has && !on ? " (dupla)" : ""}
                  <span className={`tabular-nums ${on ? "text-csoki/70" : "text-krem-2"}`}>{e.price}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
