import type { Metadata } from "next";
import { Container, PlainHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Házirend",
  description: "A Hangonyi Pizzéria étterem és vendégház házirendjének fő pontjai: nyitvatartás, asztalfoglalás, terasz, rendezvények, érkezés, távozás.",
};

const etterem = [
  ["Nyitvatartás", "Hétfő kivételével 17 órától, pénteken és szombaton 23, a többi napon 22 óráig. A konyha 21 órakor zár. Kérjük, a konyha zárása után egy órával rendezzék a számlát, és békésen hagyják el az éttermet, a teraszokat és az udvart."],
  ["Asztalfoglalás", "Személyesen vagy telefonon. A lefoglalt asztalt a megbeszélt időpont után legfeljebb 30 percig tartjuk fenn."],
  ["Csoportok", "Hat főtől kérjük előre jelezni az étkezési igényt. Menüt előzetes egyeztetéssel készítünk, az ételeket a konyhára érkezés sorrendjében, az elviteles rendelésekkel együtt."],
  ["Teraszok", "Nyitvatartás alatt a teraszokon az étterem vendégei tartózkodhatnak. A vendégház előtti teraszon a lépcsőtől balra álló, felirattal jelölt asztalok a szállóvendégeké, a jobb oldaliakat az étkező vendégek használhatják."],
  ["Szállóvendégek", "21:30-ig tartózkodhatnak az étteremben, legkésőbb az utolsó vendéggel együtt távozva."],
  ["Rendezvények", "Terítéssel, asztalrendezéssel vagy a vendégforgalom korlátozásával járó eseményeknél a rendelt ételeken felül díjat számítunk fel. Nyitvatartáson kívüli időpontot két nappal korábban jelezve igyekszünk megoldani."],
  ["Biztonság", "Az étterem és az udvar kamerával őrzött terület, a mellékhelyiségek kivételével. A PRIVÁT táblával jelölt területekre belépni tilos. Kérjük, a szülők fokozottan figyeljenek a gyerekekre."],
  ["Fényképek", "Az étteremben dolgozókról, az ételekről és az épületről készült képek, videók internetes megosztásához nem járulunk hozzá."],
];

const vendeghaz = [
  ["Érkezés, távozás", "A szoba az érkezés napján 14 órától foglalható el, a távozás napján 10 óráig kell elhagyni. A vendégek adatait a jogszabály szerint a VIZA rendszerben rögzítjük."],
  ["Ügyelet", "A szállásadó, Gyárfás-Tóth Milán 24 órában telefonon elérhető: +36 70 60 80 811."],
  ["Területek", "A vendégházhoz a szobák, a fürdők, a közösségi tér és a szobák előtti teraszrész tartozik. Magánterület, belépni tilos: a fűzfa felőli kisépületek, a pajták, a Rákóczi út 89. alatti épület és a Kamrakincsek napos terasza."],
  ["Biztonság", "Az étterem zárása után a szállás bejáratát zárva kell tartani."],
  ["Takarítás", "Hetente egyszer. Egy hétnél hosszabb tartózkodásnál ágynemű- és törölközőcsere, napi takarítás külön kérésre."],
  ["Szolgáltatások", "Felár ellenében, előre egyeztetve: reggeli, transzfer, napi takarítás. A reggelit az előző nap délutánjáig kérjük jelezni."],
  ["Kert", "A füves placc szabadon használható labdajátékra, napozásra, sátorozásra. Grillezéshez, bográcsozáshoz az eszközöket a szállásadótól lehet kérni, a tűzvédelmi szabályok betartása a foglaló vendég felelőssége. Kérjük, vigyázzanak a gyümölcsfákra."],
  ["Kisállat", "A szobákban nem helyezhető el, csak az udvaron és a kertben tartózkodhat."],
];

function Rules({ title, items }: { title: string; items: string[][] }) {
  return (
    <div>
      <h2 className="display border-b border-csoki/25 pb-4 text-4xl text-ink">{title}</h2>
      <dl className="divide-y divide-csoki/10">
        {items.map(([k, v]) => (
          <div key={k} className="py-5">
            <dt className="font-medium text-ink">{k}</dt>
            <dd className="mt-1 text-[16px] leading-relaxed text-ink-2">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Hazirend() {
  return (
    <>
    <PlainHero
      crumb="Házirend"
      title="Házirend"
      lead="A teljes házirend kifüggesztve megtalálható az étteremben és a szálláshely főbejáratánál. Itt a legfontosabb pontokat gyűjtöttük össze."
    />
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Rules title="Étterem" items={etterem} />
          <Rules title="Vendégház" items={vendeghaz} />
        </div>
      </Container>
    </section>
    </>
  );
}
