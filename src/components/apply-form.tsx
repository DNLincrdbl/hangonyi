"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { company } from "@/lib/site";

const fields = [
  { name: "nev", label: "Teljes neved", type: "text", auto: "name", required: true },
  { name: "telefon", label: "Telefonszámod", type: "tel", auto: "tel", required: true },
  { name: "email", label: "E-mail címed", type: "email", auto: "email", required: false },
  { name: "iskola", label: "Iskolád neve és címe", type: "text", auto: "off", required: true },
  { name: "evfolyam", label: "Évfolyam", type: "text", auto: "off", required: false, placeholder: "pl. X." },
  { name: "mikor", label: "Mikor csatlakoznál", type: "text", auto: "off", required: false, placeholder: "pl. szeptembertől" },
] as const;

/** Jelentkezés gyakorlati képzésre: az e-mail kliensben nyílik meg, kitöltve */
export function ApplyForm() {
  const [szakma, setSzakma] = useState("szakács");
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const lines = [
      `Szakma: ${szakma}`,
      ...fields.map((f) => `${f.label}: ${String(fd.get(f.name) ?? "").trim() || "-"}`),
    ];
    const href = `mailto:${company.email}?subject=${encodeURIComponent("Jelentkezés gyakorlati képzésre")}&body=${encodeURIComponent(
      lines.join("\n"),
    )}`;
    window.location.href = href;
  };

  return (
    <form onSubmit={onSubmit} className=" bg-white p-6 ring-1 ring-csoki/8 sm:p-8">
      <fieldset>
        <legend className="font-medium text-csoki">Milyen szakmát tanulsz</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {["szakács", "pincér-vendégtéri szakember", "fogadós-panziós"].map((s) => (
            <label
              key={s}
              className={`inline-flex h-11 cursor-pointer items-center rounded-[2px] px-4 text-[15px] font-medium ring-1 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-tornac-2 ${
                szakma === s ? "bg-csoki text-krem ring-csoki" : "bg-white text-csoki ring-csoki/15 hover:bg-mesz-2"
              }`}
            >
              <input type="radio" name="szakma" value={s} checked={szakma === s} onChange={() => setSzakma(s)} className="sr-only" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className={f.name === "iskola" ? "sm:col-span-2" : ""}>
            <span className="text-sm font-medium text-ink">
              {f.label}
              {!f.required && <span className="font-normal text-ink-3"> (nem kötelező)</span>}
            </span>
            <input
              name={f.name}
              type={f.type}
              autoComplete={f.auto}
              required={f.required}
              placeholder={"placeholder" in f ? f.placeholder : undefined}
              className="mt-1.5 h-12 w-full bg-mesz px-4 text-[16px] text-ink ring-1 ring-csoki/12 placeholder:text-ink-3/70 focus:outline-none focus:ring-2 focus:ring-tornac-2"
            />
          </label>
        ))}
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex h-12 items-center gap-2 bg-csoki px-7 tracking-[0.02em] text-[15px] font-medium text-white transition-colors hover:bg-csoki-3"
      >
        <Send className="size-4" strokeWidth={2} aria-hidden="true" />
        Jelentkezés elküldése
      </button>
      <p className="mt-4 text-sm leading-relaxed text-ink-3">
        A gomb a levelezőprogramodat nyitja meg kitöltött levéllel. A szerződéshez szükséges további adatokat (TAJ-szám,
        adóazonosító, oktatási azonosító, bankszámla) személyesen kérjük el, ne küldd el őket e-mailben.
      </p>
    </form>
  );
}
