"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from "lucide-react";

const RATIO = 1800 / 2546; // egy oldal szélesség / magasság
const FLIP_MS = 900;

type Leaf = { front: number | null; back: number | null };

function buildLeaves(spread: boolean, n: number): Leaf[] {
  if (!spread) return Array.from({ length: n }, (_, i) => ({ front: i, back: null }));
  // a borító egyedül áll jobb oldalon, utána oldalpárok, a hátlap az utolsó lap hátoldala
  const leaves: Leaf[] = [];
  for (let i = 0; i < n; i += 2) leaves.push({ front: i, back: i + 1 < n ? i + 1 : null });
  return leaves;
}

function Face({ node, side }: { node: React.ReactNode | null; side: "front" | "back" }) {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#fbf8f2] [backface-visibility:hidden] [container-type:inline-size]"
      style={side === "back" ? { transform: "rotateY(180deg)" } : undefined}
    >
      {node ?? <div className="h-full bg-csoki-2" />}
      {/* a gerinc felőli árnyék, hogy papírnak hasson */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            side === "front"
              ? "linear-gradient(to right, rgba(0,0,0,0.22), rgba(0,0,0,0.06) 4%, transparent 12%)"
              : "linear-gradient(to left, rgba(0,0,0,0.22), rgba(0,0,0,0.06) 4%, transparent 12%)",
        }}
      />
    </div>
  );
}

export function MenuFlipbook({ pages }: { pages: React.ReactNode[] }) {
  const N = pages.length;
  const wrap = useRef<HTMLDivElement>(null);
  const [spread, setSpread] = useState(true);
  const [cur, setCur] = useState(0); // hány lap van már átfordítva
  const [moving, setMoving] = useState<{ from: number; to: number } | null>(null);
  const [fs, setFs] = useState(false);
  const drag = useRef<number | null>(null);
  const swiped = useRef(false);

  const leaves = buildLeaves(spread, N);
  const max = spread ? leaves.length : N - 1;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const on = () => {
      setSpread(mq.matches);
      setCur(0);
    };
    on();
    mq.addEventListener("change", on);
    const onFs = () => setFs(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      mq.removeEventListener("change", on);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, []);

  const go = (to: number) => {
    const t = Math.max(0, Math.min(max, to));
    if (t === cur) return;
    setMoving({ from: cur, to: t });
    setCur(t);
  };

  useEffect(() => {
    if (!moving) return;
    const id = setTimeout(() => setMoving(null), FLIP_MS + Math.abs(moving.to - moving.from) * 70);
    return () => clearTimeout(id);
  }, [moving]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(cur + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(cur - 1);
    } else if (e.key === "Home") go(0);
    else if (e.key === "End") go(max);
  };

  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else wrap.current?.requestFullscreen?.();
  };

  // melyik oldalak látszanak most
  const visible = spread
    ? [cur > 0 ? leaves[cur - 1].back : null, cur < leaves.length ? leaves[cur].front : null].filter(
        (p): p is number => p !== null,
      )
    : [cur];
  const label =
    visible.length === 2 ? `${visible[0] + 1}–${visible[1] + 1}` : visible.length ? `${visible[0] + 1}` : "";

  // csukott könyvnél a borító középre csúszik, a végén a hátlap
  const shift = spread ? (cur === 0 ? "-25%" : cur === leaves.length ? "25%" : "0%") : "0%";

  const pageW = spread
    ? `min(100%, 1120px, calc((100svh - 260px) * ${RATIO * 2}))`
    : `min(100%, 460px, calc((100svh - 240px) * ${RATIO}))`;
  const fsW = spread ? `min(94vw, calc((100svh - 190px) * ${RATIO * 2}))` : `min(94vw, calc((100svh - 190px) * ${RATIO}))`;

  return (
    <div
      ref={wrap}
      className={`on-dark flex flex-col items-center ${fs ? "justify-center bg-csoki px-4 py-6" : ""}`}
      role="region"
      aria-roledescription="lapozható étlap"
      aria-label="A nyomtatott étlap"
    >
      <div
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={(e) => (drag.current = e.clientX)}
        onPointerUp={(e) => {
          if (drag.current === null) return;
          const dx = e.clientX - drag.current;
          drag.current = null;
          swiped.current = Math.abs(dx) > 40;
          if (swiped.current) go(cur + (dx < 0 ? 1 : -1));
        }}
        onPointerCancel={() => (drag.current = null)}
        className={`relative w-full touch-pan-y outline-none ${spread ? "" : "overflow-hidden"}`}
        style={{ width: fs ? fsW : pageW, aspectRatio: spread ? RATIO * 2 : RATIO, perspective: "2600px" }}
      >
        <div
          className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.645,0.045,0.355,1)]"
          style={{ transform: `translateX(${shift})`, transformStyle: "preserve-3d" }}
        >
          {/* a lapok alatti árnyék */}
          <div
            aria-hidden="true"
            className="absolute inset-y-[2%] transition-[left,right] duration-700"
            style={{
              left: spread && cur === 0 ? "50%" : "0%",
              right: spread && cur === leaves.length ? "50%" : "0%",
              boxShadow: "0 40px 80px -20px rgba(0,0,0,0.7), 0 18px 30px -12px rgba(0,0,0,0.5)",
            }}
          />
          {leaves.map((leaf, i) => {
            const flipped = i < cur;
            const inMove =
              moving && i >= Math.min(moving.from, moving.to) && i < Math.max(moving.from, moving.to);
            const forward = moving ? moving.to > moving.from : true;
            const order = moving ? (forward ? i - moving.from : moving.from - 1 - i) : 0;
            const z = inMove ? 100 + (forward ? i : leaves.length - i) : flipped ? i + 1 : leaves.length - i;
            return (
              <div
                key={`${spread}-${i}`}
                aria-hidden={!visible.includes(leaf.front ?? -1) && !visible.includes(leaf.back ?? -1)}
                onClick={() => {
                  if (swiped.current) {
                    swiped.current = false;
                    return;
                  }
                  go(flipped ? cur - 1 : cur + 1);
                }}
                className="absolute top-0 h-full cursor-pointer"
                style={{
                  left: spread ? "50%" : 0,
                  width: spread ? "50%" : "100%",
                  zIndex: z,
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transform: flipped ? "rotateY(-180deg)" : "rotateY(0deg)",
                  transition: `transform ${FLIP_MS}ms cubic-bezier(0.645,0.045,0.355,1) ${inMove ? order * 70 : 0}ms`,
                }}
              >
                <Face node={leaf.front !== null ? pages[leaf.front] : null} side="front" />
                {spread && <Face node={leaf.back !== null ? pages[leaf.back] : null} side="back" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* vezérlés */}
      <div className="mt-10 flex w-full max-w-[1120px] px-6 sm:px-0 flex-wrap items-center justify-between gap-x-6 gap-y-4 text-krem">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(cur - 1)}
            disabled={cur === 0}
            aria-label="Előző oldal"
            className="flex size-12 items-center justify-center rounded-full border border-krem/25 transition-colors hover:border-tornac hover:text-tornac disabled:opacity-30 disabled:hover:border-krem/25 disabled:hover:text-krem"
          >
            <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(cur + 1)}
            disabled={cur === max}
            aria-label="Következő oldal"
            className="flex size-12 items-center justify-center rounded-full border border-krem/25 transition-colors hover:border-tornac hover:text-tornac disabled:opacity-30 disabled:hover:border-krem/25 disabled:hover:text-krem"
          >
            <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <p className="ml-3 min-w-[6ch] tabular-nums text-krem-2" aria-live="polite">
            <span className="display text-2xl text-white">{label}</span> / {N}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleFs}
            className="inline-flex h-12 items-center gap-2.5 px-4 text-[15px] tracking-[0.02em] text-krem/85 transition-colors hover:text-white"
          >
            {fs ? (
              <Minimize2 className="size-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Maximize2 className="size-4" strokeWidth={1.5} aria-hidden="true" />
            )}
            {fs ? "Kilépés" : "Teljes képernyő"}
          </button>
        </div>
      </div>

      {/* haladás és bélyegképek */}
      <div className="mt-6 w-full max-w-[1120px] px-6 sm:px-0">
        <div className="relative h-px bg-krem/15">
          <div
            className="absolute inset-y-0 left-0 bg-tornac transition-[width] duration-700"
            style={{ width: `${((visible[visible.length - 1] ?? 0) + 1) * (100 / N)}%` }}
          />
        </div>
        {!fs && (
          <ul className="mt-6 flex gap-3 overflow-x-auto pb-2">
            {pages.map((node, j) => {
              const on = visible.includes(j);
              return (
                <li key={j} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => go(spread ? Math.ceil(j / 2) : j)}
                    aria-label={`Ugrás a(z) ${j + 1}. oldalra`}
                    tabIndex={0}
                    aria-current={on ? "page" : undefined}
                    className={`relative block w-16 overflow-hidden sm:w-20 transition-[opacity,outline-color] sm:w-16 ${
                      on ? "opacity-100 outline outline-1 outline-offset-4 outline-tornac" : "opacity-45 hover:opacity-80"
                    }`}
                    style={{ aspectRatio: RATIO }}
                  >
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#fbf8f2] [container-type:inline-size]">
                      {node}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
