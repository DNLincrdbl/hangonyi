# Hangonyi Pizzéria és Vendégház

A hangonyipizzeria.hu új oldala. Next.js 16 (App Router, Turbopack), React 19, Tailwind v4, TypeScript. Minden oldal statikus.

## Futtatás

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Szerkezet

- `src/lib/site.ts`: minden tartalom egy helyen (elérhetőség, nyitvatartás, kiszállítás, pizzák, feltétek, étlap, italok, szobák, idővonal). Árat, nyitvatartást itt kell módosítani.
- `src/app/*`: oldalak (főoldal, étterem, étlap, vendégház, kamrakincsek, történetünk, oktatás, környék, kapcsolat, házirend).
- `src/components/*`: fejléc, lábléc, intro, pizzaösszeállító, lapozható étlap, galéria, térkép.

Betűk: Bodoni Moda (címek), Jost (szöveg). Színek: `src/app/globals.css`.
- `next.config.ts`: 301-es átirányítások a régi WordPress címekről.
- `public/images`: a régi oldal saját fotói, logó (vektorizálva).
- `src/lib/etlap-book.ts` és `src/components/menu-pages.tsx`: a lapozható étlap saját oldalai (a régi PDF tartalmából), `src/components/menu-flipbook.tsx`: a lapozó.

## Ellenőrizendő tartalom

- Az étlap és az itallap árai a 2021-es PDF-ből származnak, frissíteni kell (site.ts és etlap-book.ts).
- Nyitás éve: az étterem oldalon 2009, az oktatás oldalon 2010 szerepelt. Most 2009 van kint.
- A Benedektúra interaktív bejárás nincs átvéve, a /Benedektura a történet oldalra mutat.
- A szobafotók szobákhoz rendelése a képek alapján becsült.
- A vadászat kép csak hangulatkép.
