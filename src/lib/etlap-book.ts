/* A nyomtatott étlap tartalma (2021-es PDF), saját szerkezetben a lapozható étlaphoz.
   Az ételek és a pizzák a site.ts-ből jönnek, itt csak ami a lapozóhoz kell még. */

/** A pizzák angol leírása az étlapról */
export const pizzaEn: Record<string, string> = {
  Margherita: "Spicy tomato base, sliced tomato, mozzarella",
  "Son-Go-Ku": "Spicy tomato base, ham, mushrooms, corn, mozzarella",
  Camambert: "Sour cream base, ham, chicken breast, Camembert cheese",
  Hawaii: "Spicy tomato base, ham, pineapple",
  Milano: "Spicy tomato base, salami, ham, mushrooms, onion",
  Hangonyi: "Spicy tomato base, ham, sausage, onion, sour cream, pepperoni",
  Ökörszem: "Spicy tomato base, ham, onion, mozzarella, two fried eggs",
  Magyaros: "Spicy tomato base, sausage, bacon, Erős Pista, onion, jalapeño",
  Vegetáriánus: "Sour cream base, sliced tomato, corn, broccoli, mushrooms, olives",
  Kalória: "Sour cream base, salami, ham, bacon, corn",
  "Bence kedvence": "Sour cream base, chicken breast, ham, corn, ketchup",
  "Mariska csirkéje": "Spicy tomato base, chicken breast, salami, mushrooms",
  "Domaházai erős": "Spicy tomato base, chicken breast, Erős Pista, bacon, corn, sour cream, pepperoni",
};

export const toppingTiers: { items: string; price: string }[] = [
  { items: "sonka, kolbász, hagyma, gomba, kukorica, pepperóni, tojás", price: "400" },
  { items: "bacon, szalámi, feta, camambert, jalapeño, olíva", price: "500" },
  { items: "gyros csirkemell, parmezán, brokkoli", price: "550" },
  { items: "duplasajt, négysajt", price: "750" },
  { items: "tenger gyümölcsei, tonhal", price: "950" },
  { items: "ketchup, majonéz, mustár", price: "300" },
  { items: "pizzadoboz, elviteles habdoboz", price: "300" },
];

export type DrinkLine = { name: string; detail?: string; price: string };
export type DrinkGroup = { title: string; note?: string; cols?: [string, string]; items: DrinkLine[] };

export const softDrinks: DrinkGroup[] = [
  {
    title: "Kávé és tea",
    items: [
      { name: "Presszókávé", price: "600" },
      { name: "Caffè latte", price: "800" },
      { name: "Egy pohár meleg tea", price: "600" },
    ],
  },
  {
    title: "Házi szörp",
    note: "A Kamrakincsek rézüstjéből, kistermelőtől",
    items: [
      { name: "Bodzavirág vagy toboz", detail: "0,5 l pohár", price: "1 100" },
      { name: "Meggy, citrus mix, málna", detail: "Piroska, 0,5 l pohár", price: "1 100" },
    ],
  },
  {
    title: "Üdítők és víz",
    items: [
      { name: "Pepsi, Coca-Cola, Canada Dry, narancs, tonic", detail: "0,25 l üveg", price: "650" },
      { name: "Toma eper vagy barack", detail: "0,25 l üveg", price: "650" },
      { name: "Hell energiaital", detail: "0,25 l doboz", price: "600" },
      { name: "Theodora ásványvíz", detail: "szénsavas vagy mentes, 0,33 l", price: "600" },
    ],
  },
];

export const beers: DrinkGroup = {
  title: "Sörök",
  items: [
    { name: "Gösser csapolt", detail: "pohár 0,3 l", price: "750" },
    { name: "Gösser csapolt", detail: "korsó 0,5 l", price: "1 250" },
    { name: "Heineken", detail: "0,5 l üveg", price: "900" },
    { name: "Kozel", detail: "0,5 l üveg", price: "900" },
    { name: "Soproni Démon barna", detail: "0,5 l üveg", price: "900" },
    { name: "Gösser citrom, alkoholmentes", detail: "0,33 l üveg", price: "900" },
    { name: "Mort Subite meggyes sör", detail: "0,25 l üveg", price: "1 000" },
  ],
};

export const wines: { kind: string; items: { winery: string; wine: string }[] }[] = [
  {
    kind: "Fehér",
    items: [
      { winery: "Nyakas Pince", wine: "Etyek-Budai Chardonnay" },
      { winery: "Benedek Péter", wine: "Mátrai Irsai Olivér" },
      { winery: "Figula Pincészet", wine: "Balatonfüredi Olaszrizling" },
    ],
  },
  { kind: "Rosé", items: [{ winery: "Légli Géza", wine: "Szőlőskislaki rosé, Dél-Balaton" }] },
  {
    kind: "Vörös",
    items: [
      { winery: "Légli Géza", wine: "Vitéz Cabernet Sauvignon, Dél-Balaton" },
      { winery: "Tüske Pince, Halmai Csaba", wine: "Szekszárdi Baranyavölgyi Kékfrankos" },
    ],
  },
  {
    kind: "Édes",
    items: [
      { winery: "Disznókő Szőlőbirtok", wine: "Hattyús Tokaji Késői szüret Furmint" },
      { winery: "Thummerer Pincészet", wine: "Tréfli Egri Cuvée" },
    ],
  },
];

export const wineBits: DrinkLine[] = [
  { name: "Martini Bianco", detail: "1 dl", price: "800" },
  { name: "BB pezsgő, édes vagy félszáraz", detail: "0,75 l", price: "3 000" },
];

export const palinka: DrinkGroup = {
  title: "Pálinkák",
  cols: ["3 cl", "5 cl"],
  items: [
    { name: "Panyolai Elixír szatmári szilva", detail: "52%", price: "1 140|1 900" },
    { name: "Panyolai Elixír kajszibarack", detail: "40%", price: "1 140|1 900" },
    { name: "Panyolai Elixír birsalma", detail: "40%", price: "1 140|1 900" },
    { name: "Kóser szilvapálinka", price: "660|1 100" },
    { name: "Vilmoskörte ágyas", price: "660|1 100" },
    { name: "Fütyülős mézes ágyas", price: "660|1 100" },
  ],
};

export const spirits: DrinkGroup[] = [
  {
    title: "Keserűk és likőrök",
    cols: ["3 cl", "5 cl"],
    items: [
      { name: "Unicum, Unicum Szilva, Barista", price: "660|1 100" },
      { name: "Unicum Riserva", price: "840|1 400" },
      { name: "Jägermeister", price: "660|1 100" },
      { name: "Baileys Irish Cream", price: "660|1 100" },
      { name: "Baileys Strawberries & Cream", price: "660|1 100" },
      {
        name: "Fütyülős likőrök",
        detail: "feketecseresznye, tutti frutti, csokis mogyoró, trópusi gyümölcs, epres-rosé",
        price: "660|1 100",
      },
    ],
  },
  {
    title: "Rövidek",
    cols: ["3 cl", "5 cl"],
    items: [
      { name: "Finlandia vodka", price: "660|1 100" },
      { name: "Jack Daniel’s whisky", price: "660|1 100" },
      { name: "Diplomático Reserva Exclusiva rum", detail: "40%", price: "1 140|1 900" },
      { name: "Sierra Silver tequila", price: "660|1 100" },
      { name: "Beefeater gin", price: "600|1 000" },
      { name: "Kalumba blood orange gin", price: "600|1 000" },
    ],
  },
];

export const bookInfo: string[] = [
  "Allergiát vagy intoleranciát okozó összetevőkről kérdezze a tulajdonost.",
  "Féladag ételt nem készítünk.",
  "Fizetés készpénzzel, bankkártyával vagy SZÉP-kártyával. A kártyás fizetést és az áfás számla igényét kérjük, előre jelezze.",
  "Az ételeket a konyhára érkezés sorrendjében készítjük, az elviteles rendeléseket is. Előre egyeztetett rendelést szívesen fogadunk.",
  "Az árak forintban értendők, a változás jogát fenntartjuk.",
  "Aktuális szállásdíjainkat a szallas.hu oldalon találja.",
  "A házirend a pulthelyiségben olvasható.",
];
