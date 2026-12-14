// Minden tény a régi hangonyipizzeria.hu oldalról és az étlap PDF-ből származik.

export const company = {
  name: "Hangonyi Pizzéria",
  porta: "Hangonyi Porta",
  tagline: "Szívedben béke, lelkedben nyugalom – érezd jól magad, Hangonyon",
  phone: { display: "+36 70 60 80 811", href: "tel:+36706080811" },
  email: "mindenkiegy@gmail.com",
  address: {
    entrance: "3626 Hangony, Dózsa György út 2. mellett",
    entranceShort: "Dózsa György út 2. mellett",
    postal: "3626 Hangony, Rákóczi út 93.",
    city: "Hangony",
    zip: "3626",
  },
  owner: "Gyárfás-Tóth Milán",
  hostess: "Gyárfás-Sulyok Zsanett",
  legal: {
    name: "MILUBEN Kft.",
    address: "3671 Borsodnádasd, Kossuth út 46.",
    tax: "22920250-2-05",
    bank: "10400353-50526668-56491009",
  },
  links: {
    facebook: "https://www.facebook.com/Hangonyi.Pizzeria",
    kamrakincsek: "https://kamrakincsek.hangonyipizzeria.hu/",
    kamrakincsekArlista: "https://kamrakincsek.hangonyipizzeria.hu/termek-ar-lista/",
    kostoloProgram: "https://kamrakincsek.hangonyipizzeria.hu/palinka-kostolo-a-birs-birtokon/program/",
    palosKolostor: "https://kamrakincsek.hangonyipizzeria.hu/palos-kolostor/",
    sportklub: "https://sportklub.hangonyipizzeria.hu/",
    szallas: "https://szallas.hu/hangonyi-pizzeria-es-vendeghaz-hangony",
    video: "https://www.youtube.com/watch?v=_fl4IQfLyko",
    mnvh: "https://www.mnvh.hu/",
  },
} as const;

const LAT = 48.226607;
const LNG = 20.202441;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${LAT},${LNG}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${LAT},${LNG}&z=16&output=embed`;

/** Nyitvatartás percekben, 0 = vasárnap */
export type Day = { label: string; short: string; open: number | null; close: number | null };
const h = (x: number) => x * 60;
export const hours: Day[] = [
  { label: "Vasárnap", short: "V", open: h(17), close: h(22) },
  { label: "Hétfő", short: "H", open: null, close: null },
  { label: "Kedd", short: "K", open: h(17), close: h(22) },
  { label: "Szerda", short: "Sze", open: h(17), close: h(22) },
  { label: "Csütörtök", short: "Cs", open: h(17), close: h(22) },
  { label: "Péntek", short: "P", open: h(17), close: h(23) },
  { label: "Szombat", short: "Szo", open: h(17), close: h(23) },
];
export const weekOrder = [1, 2, 3, 4, 5, 6, 0];
export const kitchen = { open: "17:00", close: "21:00", lastOrder: "20:45" };
export const fmt = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;

export const closedDays = [
  "Március 15.",
  "Húsvétvasárnap",
  "Május 1.",
  "Pünkösdvasárnap",
  "Augusztus 20.",
  "A karácsonyi piros betűs ünnepek és a szilveszteri időszak",
  "Minden végig nyitva tartott hosszú hétvégét követő hét vasárnapja",
];

export const delivery = [
  { place: "Hangony", rule: "Ingyenes kiszállítás" },
  { place: "Szentsimon, a templomig", rule: "Ingyenes kiszállítás" },
  { place: "Hangonyi horgásztó", rule: "400 Ft kiszállítási díj" },
  { place: "Kissikátor", rule: "Legalább 3 pizza, plusz az üzemanyagköltség" },
  { place: "Ózd, Újváros tér", rule: "Legalább 3 pizza, plusz az üzemanyagköltség" },
];

export const nav = [
  { href: "/etterem", label: "Étterem" },
  { href: "/etlap", label: "Étlap" },
  { href: "/vendeghaz", label: "Vendégház" },
  { href: "/kamrakincsek", label: "Kamrakincsek" },
  { href: "/tortenetunk", label: "Történetünk" },
  { href: "/kornyek", label: "Környék" },
  { href: "/kapcsolat", label: "Kapcsolat" },
] as const;

/* ---------------------------------------------------------------- Étlap */

export type Topping =
  | "paradicsom"
  | "mozzarella"
  | "sonka"
  | "gomba"
  | "kukorica"
  | "csirke"
  | "camembert"
  | "ananasz"
  | "szalami"
  | "hagyma"
  | "kolbasz"
  | "tejfol"
  | "pepperoni"
  | "tojas"
  | "bacon"
  | "erospista"
  | "jalapeno"
  | "brokkoli"
  | "oliva"
  | "ketchup"
  | "feta"
  | "parmezan"
  | "gyros"
  | "duplasajt"
  | "negysajt"
  | "tenger"
  | "tonhal";

export type Pizza = {
  name: string;
  base: "paradicsomos" | "tejfölös";
  desc: string;
  toppings: Topping[];
  price: number;
};

export const pizzas: Pizza[] = [
  { name: "Margherita", base: "paradicsomos", desc: "szeletelt paradicsom, mozzarella", toppings: ["paradicsom", "mozzarella"], price: 1950 },
  { name: "Son-Go-Ku", base: "paradicsomos", desc: "sonka, gomba, kukorica, mozzarella", toppings: ["sonka", "gomba", "kukorica", "mozzarella"], price: 2850 },
  { name: "Hawaii", base: "paradicsomos", desc: "sonka, ananász", toppings: ["sonka", "ananasz"], price: 2750 },
  { name: "Milano", base: "paradicsomos", desc: "szalámi, sonka, gomba, hagyma", toppings: ["szalami", "sonka", "gomba", "hagyma"], price: 2900 },
  { name: "Hangonyi", base: "paradicsomos", desc: "sonka, kolbász, hagyma, tejföllel megspékelve, pepperóni", toppings: ["sonka", "kolbasz", "hagyma", "tejfol", "pepperoni"], price: 2900 },
  { name: "Magyaros", base: "paradicsomos", desc: "kolbász, bacon, Erős Pista, hagyma, jalapeño", toppings: ["kolbasz", "bacon", "erospista", "hagyma", "jalapeno"], price: 2900 },
  { name: "Ökörszem", base: "paradicsomos", desc: "sonka, hagyma, mozzarella, két tükörtojás", toppings: ["sonka", "hagyma", "mozzarella", "tojas"], price: 3050 },
  { name: "Mariska csirkéje", base: "paradicsomos", desc: "csirkemell, szalámi, gomba", toppings: ["csirke", "szalami", "gomba"], price: 3050 },
  { name: "Kalória", base: "tejfölös", desc: "szalámi, sonka, bacon, kukorica", toppings: ["szalami", "sonka", "bacon", "kukorica"], price: 3050 },
  { name: "Camambert", base: "tejfölös", desc: "sonka, csirkemell, camembert sajt", toppings: ["sonka", "csirke", "camembert"], price: 3100 },
  { name: "Vegetáriánus", base: "tejfölös", desc: "paradicsomszelet, kukorica, brokkoli, gomba, oliva", toppings: ["paradicsom", "kukorica", "brokkoli", "gomba", "oliva"], price: 3100 },
  { name: "Bence kedvence", base: "tejfölös", desc: "csirkemell, sonka, kukorica, ketchup", toppings: ["csirke", "sonka", "kukorica", "ketchup"], price: 3100 },
  { name: "Domaházai erős", base: "paradicsomos", desc: "csirkemell, Erős Pista, bacon, kukorica, tejföllel megspékelve, pepperóni", toppings: ["csirke", "erospista", "bacon", "kukorica", "tejfol", "pepperoni"], price: 3450 },
];

export type Extra = { id: Topping; label: string; price: number };
export const extras: Extra[] = [
  { id: "sonka", label: "Sonka", price: 400 },
  { id: "kolbasz", label: "Kolbász", price: 400 },
  { id: "hagyma", label: "Hagyma", price: 400 },
  { id: "gomba", label: "Gomba", price: 400 },
  { id: "kukorica", label: "Kukorica", price: 400 },
  { id: "pepperoni", label: "Pepperóni", price: 400 },
  { id: "tojas", label: "Tojás", price: 400 },
  { id: "bacon", label: "Bacon", price: 500 },
  { id: "szalami", label: "Szalámi", price: 500 },
  { id: "feta", label: "Feta", price: 500 },
  { id: "camembert", label: "Camembert", price: 500 },
  { id: "jalapeno", label: "Jalapeño", price: 500 },
  { id: "oliva", label: "Oliva", price: 500 },
  { id: "gyros", label: "Gyros csirkemell", price: 550 },
  { id: "parmezan", label: "Parmezán", price: 550 },
  { id: "brokkoli", label: "Brokkoli", price: 550 },
  { id: "duplasajt", label: "Dupla sajt", price: 750 },
  { id: "negysajt", label: "Négysajt", price: 750 },
  { id: "tonhal", label: "Tonhal", price: 950 },
  { id: "tenger", label: "Tenger gyümölcsei", price: 950 },
];
export const boxPrice = 300;

export type Dish = { name: string; desc: string; price: number | string; note?: string };
export const menu: { title: string; items: Dish[] }[] = [
  {
    title: "Leves",
    items: [{ name: "Hagymakrémleves cipóban", desc: "Sült cipóban tálalva", price: 1700 }],
  },
  {
    title: "Sültek",
    items: [
      {
        name: "„Lampadja” sertésoldalas",
        desc: "Pikáns, borsos, paradicsomos pácban forgatott oldalas kemencében sütve, mexikói ízesítéssel, pizzakenyérrel és hétfűszeres tejfölös öntettel",
        price: 3690,
      },
      {
        name: "Csirkeszárnyak",
        desc: "Paradicsomos pácban, kemencében sütve, rántott mellfiléscsíkokkal, hasábburgonyával és hétfűszeres tejfölös öntettel",
        price: 3490,
        note: "Bundában is kérheted",
      },
      { name: "Sertéscsülök", desc: "Sous-vide eljárással készült csülökszeletek lila káposztával és hasábburgonyával", price: 3690 },
      {
        name: "Gyros tál",
        desc: "Friss zöldséggel, hasábburgonyával, szárnyasragúval és választható öntettel: kapros, ezersziget, csípős vagy hétfűszeres",
        price: 3690,
        note: "Palacsintába göngyölve 2 690 Ft",
      },
      { name: "Rántott hús", desc: "Rántott sertéskaraj házi vegyes vágottal és hasábburgonyával", price: 2990, note: "A vegyes vágott a saját kertünk káposztájából és répájából készül" },
    ],
  },
  {
    title: "Saláta",
    items: [
      {
        name: "Friss saláta",
        desc: "Jégsaláta, paradicsom, paprika, uborka, lilahagyma, sült ceruzabab, pizzagolyók, reszelt sajt. Kérheted csirkeragúval (+550 Ft), sonkacsíkokkal (+400 Ft), tonhallal és olívabogyóval (+950 Ft)",
        price: 2250,
      },
    ],
  },
  {
    title: "Desszertek",
    items: [
      { name: "Házi almásrétes", desc: "Birsalmabefőttel és vaníliasodóval, a porta gyümölcsöséből", price: 900 },
      {
        name: "Óriás palacsinta lekvárral",
        desc: "Rézüstben főzött házi lekvárral: eper, gyömbéres körte, sárgabarack, szilva vagy szegfűszeges-fahéjas birsalma, a készlet erejéig",
        price: 1700,
      },
      { name: "Óriás palacsinta Nutellával vagy Kinderrel", desc: "Választható pudingöntettel: vanília, csoki, mogyoró", price: 1850 },
    ],
  },
];

export const drinks: { title: string; items: { name: string; detail?: string; price: string }[] }[] = [
  {
    title: "Házi szörpök és kávé",
    items: [
      { name: "Házi szörp", detail: "bodzavirág vagy toboz, 0,5 l", price: "1 100 Ft" },
      { name: "Presszókávé", price: "600 Ft" },
      { name: "Caffè latte", price: "800 Ft" },
      { name: "Egy pohár meleg tea", price: "600 Ft" },
    ],
  },
  {
    title: "Sör",
    items: [
      { name: "Gösser csapolt", detail: "0,3 l / 0,5 l", price: "750 / 1 250 Ft" },
      { name: "Üveges sörök", detail: "Heineken, Kozel, Gösser citrom, Soproni Démon", price: "900 Ft-tól" },
      { name: "Mort Subite meggyes sör", detail: "0,25 l", price: "1 000 Ft" },
    ],
  },
  {
    title: "Bor",
    items: [
      { name: "Fehér-, rosé- és vörösbor", detail: "Nyakas, Benedek Péter, Figula, Légli Géza, Tüske Pince, Thummerer", price: "800 Ft / dl" },
      { name: "Pezsgő", detail: "BB édes vagy félszáraz, 0,75 l", price: "3 000 Ft" },
    ],
  },
  {
    title: "Pálinka",
    items: [
      { name: "Panyolai Elixír", detail: "szatmári szilva, kajszibarack, birsalma; 3 cl / 5 cl", price: "1 140 / 1 900 Ft" },
      { name: "Vilmoskörte ágyas, kóser szilva", detail: "3 cl / 5 cl", price: "660 / 1 100 Ft" },
    ],
  },
];

/* --------------------------------------------------------------- Szobák */

export type Room = {
  slug: string;
  name: string;
  guests: number;
  beds: string;
  summary: string;
  details: string[];
  photos: { src: string; w: number; h: number; alt: string }[];
};

export const rooms: Room[] = [
  {
    slug: "boltives",
    name: "Boltíves szoba",
    guests: 2,
    beds: "Franciaágy",
    summary:
      "Boltozott mennyezet, kovácsoltvas ágy, olajfestmény a falon. Az előtérből pár lépés a saját konyha, az ablak az utcafrontra néz.",
    details: [
      "Konyha egyzónás főzőlappal, edényekkel, étkészlettel",
      "Saját fürdőszoba zuhanyzóval",
      "Külön kérésre egybenyitható a Cserepes és a Gerendás szobával",
    ],
    photos: [
      { src: "/images/szoba/boltives-1.jpg", w: 2000, h: 1336, alt: "A Boltíves szoba franciaággyal és boltozott mennyezettel" },
      { src: "/images/szoba/boltives-ajto.jpg", w: 935, h: 1400, alt: "Régi faragott ajtókeret a Boltíves szoba bejáratánál" },
      { src: "/images/szoba/boltives-2.jpg", w: 2000, h: 1336, alt: "A Boltíves szoba cserépkályhával" },
    ],
  },
  {
    slug: "cserepes",
    name: "Cserepes szoba",
    guests: 4,
    beds: "4 egyszemélyes ágy, két hálótérben",
    summary:
      "Apartman két hálótérrel, fotelekkel és saját konyhával. Az étkezőjében előzetes egyeztetéssel akár tíz ember is leül egy asztalhoz.",
    details: [
      "Konyha kétzónás főzőlappal",
      "Közös étkező, akár 10 főnek",
      "Külön kérésre egybenyitható a Boltíves szobával",
    ],
    photos: [
      { src: "/images/szoba/cserepes-1.jpg", w: 2000, h: 1336, alt: "A Cserepes szoba két ággyal és bőrfotelekkel" },
      { src: "/images/szoba/cserepes-2.jpg", w: 2000, h: 1336, alt: "A Cserepes szoba nappalija üvegasztallal" },
      { src: "/images/szoba/konyha.jpg", w: 2000, h: 1336, alt: "Konyha sárga szekrényekkel és étkezőasztallal" },
      { src: "/images/szoba/cserepes-3.jpg", w: 2000, h: 1336, alt: "A Cserepes szoba második hálótere" },
    ],
  },
  {
    slug: "gerendas",
    name: "Gerendás szoba",
    guests: 3,
    beds: "3 egyszemélyes ágy",
    summary:
      "Sötét mennyezeti gerendák, farönkös falburkolat, zöld függönyök. Az ablakból a teraszon át a pizzéria udvarára látni.",
    details: [
      "Teakonyha és fürdőszoba az előtérben",
      "Hűtő, mikrohullámú sütő, vízforraló",
      "Külön kérésre egybenyitható a Boltíves szobával",
    ],
    photos: [
      { src: "/images/szoba/gerendas-1.jpg", w: 2000, h: 1336, alt: "A Gerendás szoba három ággyal és mennyezeti gerendákkal" },
      { src: "/images/szoba/gerendas-2.jpg", w: 2000, h: 1336, alt: "Két ágy a Gerendás szobában, köztük fotel" },
    ],
  },
];

export const timeline = [
  { year: "1735", title: "Épül a kúria", text: "A Somoskeöy nemesi család házának falai ma is állnak. A felújításkor a falakból az elpusztult hangonyi pálos kolostor mésztufa kövei kerültek elő." },
  { year: "2009", title: "Megnyílik a pizzéria", text: "Dupla kereszt-boltíves teremben, múlt századi vidéki régiségek között. A pizzák a vendégek ötleteiből formálódtak hangonyivá." },
  { year: "2014", title: "Tanulók a konyhán", text: "Szakács, pincér és panziós-fogadós tanulók gyakorlati képzőhelye lettünk, BOKIK mesterszakács vezetésével." },
  { year: "2017", title: "Vendégház", text: "A szomszédos épületben három egyedi szoba nyílik, összesen kilenc férőhellyel." },
  { year: "Ma", title: "Hangonyi Porta", text: "Étterem, vendégház, a Kamrakincsek kóstolóhelye és a Hangonyi Sport Klub egy portán." },
];
