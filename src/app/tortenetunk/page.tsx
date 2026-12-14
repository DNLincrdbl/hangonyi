import type { Metadata } from "next";
import Image from "next/image";
import { company, timeline } from "@/lib/site";
import { Container, PageHero, SectionHead } from "@/components/page-hero";
import { PillLink } from "@/components/pill-link";

export const metadata: Metadata = {
  title: "Történetünk",
  description:
    "Gyárfás-Tóth Milán mesterszakács és Gyárfás-Sulyok Zsanett portája: a Somoskeöy-kúria 1735-ös falai, a pizzéria 2009 óta, vendégház, Kamrakincsek és sport klub.",
};

export default function Tortenetunk() {
  return (
    <>
      <PageHero
        crumb="Történetünk"
        image="/images/foto/boltiv-kandallo.jpg"
        alt="A boltíves terem kandallóval és régiségekkel"
        title="Hagyományt őrzünk, értéket teremtünk"
        lead="A Hangonyi Portához tartozik a pizzéria és vendégháza, a Hangonyi Kamrakincsek és a Hangonyi Sport Klub. Egy család, egy udvar."
      />

      <section className="py-20 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div className="arch relative aspect-[4/5] max-w-[500px] overflow-hidden bg-mesz-3">
            <Image
              src="/images/foto/kamrakincsek-stand.jpg"
              alt="Gyárfás-Tóth Milán a Kamrakincsek standjánál, a terítéken lekvárok és birsalma"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <blockquote className="display text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.08] text-csoki">
              „Számomra a főzés nem csak munka, hanem küldetés.”
            </blockquote>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-2">
              <p>
                {company.owner} a porta alapítója és gazdája. Közel két évtizedes vendéglátói múlttal, BOKIK mesterszakácsként és
                mezőgazdasági technikusként tért vissza a gyökereihez, hogy létrehozza ezt a birtokot.
              </p>
              <p>
                Az ételek a legjobb alapanyagokból és a saját gazdaság, a Kamrakincsek terméséből készülnek, a feleségével
                közösen.
              </p>
            </div>
            <div className="mt-10 bg-mesz-2 p-6 sm:p-8">
              <h2 className="display text-2xl text-csoki">{company.hostess}, a ház asszonya</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-ink-2">
                Zsanett a porta szíve-lelke: ő felel a vendégház adminisztrációjáért, a recepcióért és a vendégek fogadásáért. A
                Hangonyi Sport Klub vezetőjeként a helyi közösség összefogásán dolgozik. Foglalással vagy a klubbal kapcsolatban ő
                segít.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <div className="on-dark overflow-hidden bg-csoki text-krem">
          <Container className="py-16 sm:py-24">
            <SectionHead tone="dark" title="Közel háromszáz év egy udvaron" />
            <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
              {timeline.map((t) => (
                <li key={t.year} className="border-t border-krem/15 pt-5">
                  <p className="display text-4xl tabular-nums text-tornac">{t.year}</p>
                  <h3 className="mt-3 text-lg font-medium text-krem">{t.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-krem-2">{t.text}</p>
                </li>
              ))}
            </ol>
          </Container>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-3 lg:gap-10">
          <div>
            <h2 className="display text-3xl text-csoki">A pálos kolostor kövei</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
              A porta épületeinek falai az egykori hangonyi pálos kolostor mésztufa köveit őrzik, a török hódoltság utáni
              beépítésből. A pálosok nyomait a Hangonyi Barát nevű interaktív nyomozós túra járja be.
            </p>
            <div className="mt-6">
              <PillLink href={company.links.palosKolostor} variant="light" className="text-ink">
                A pálos kolostorról
              </PillLink>
            </div>
          </div>
          <div>
            <h2 className="display text-3xl text-csoki">Elismerések</h2>
            <ul className="mt-4 space-y-4 text-[17px] leading-relaxed text-ink-2">
              <li>A Borsod-Abaúj-Zemplén Vármegyei Kereskedelmi és Iparkamara elismerése: tanulóképzés terén kiemelkedő gazdálkodó szervezet</li>
              <li>HÍR-védjegyes étel: a hangonyi begyerő</li>
              <li>
                Cikk a Magyar Nemzeti Vidéki Hálózat oldalán: <span className="font-medium text-csoki">Hagyományőrzés egy hangonyi pizzériában</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="display text-3xl text-csoki">Hangonyi Sport Klub</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
              Közösség és sport a portán: labdarúgás, darts és nyári gyerektábor. Csatlakozz az edzésekhez vagy a táborokhoz.
            </p>
            <div className="mt-6">
              <PillLink href={company.links.sportklub} variant="light" className="text-ink">
                A klub oldala
              </PillLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-32">
        <Container>
          <div className="grid gap-8 bg-mesz-2 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-14">
            <div>
              <h2 className="display text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.05] text-csoki">
                Szakácsnak, pincérnek tanulsz?
              </h2>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-2">
                2014 óta gyakorlati képzőhely vagyunk vendéglátós tanulóknak, mesterszakács vezetésével.
              </p>
            </div>
            <PillLink href="/oktatas" className="justify-self-start">
              Gyakorlati képzés
            </PillLink>
          </div>
        </Container>
      </section>
    </>
  );
}
