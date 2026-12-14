import type { Topping } from "@/lib/site";

/* Determinisztikus „véletlen”: szerveren és kliensen ugyanazt adja */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r1 = (n: number) => Math.round(n * 10) / 10;

function scatter(seed: number, n: number, radius = 132) {
  const rand = rng(seed);
  const pts: { x: number; y: number; r: number }[] = [];
  let guard = 0;
  while (pts.length < n && guard++ < 600) {
    const ang = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * radius;
    const x = 200 + Math.cos(ang) * dist;
    const y = 200 + Math.sin(ang) * dist;
    if (pts.some((p) => (p.x - x) ** 2 + (p.y - y) ** 2 < 22 ** 2) && guard < 400) continue;
    pts.push({ x: r1(x), y: r1(y), r: Math.round(rand() * 360) });
  }
  return pts;
}

const SEEDS: Record<Topping, number> = {
  paradicsom: 11, mozzarella: 12, sonka: 13, gomba: 14, kukorica: 15, csirke: 16, camembert: 17,
  ananasz: 18, szalami: 19, hagyma: 20, kolbasz: 21, tejfol: 22, pepperoni: 23, tojas: 24,
  bacon: 25, erospista: 26, jalapeno: 27, brokkoli: 28, oliva: 29, ketchup: 30, feta: 31,
  parmezan: 32, gyros: 33, duplasajt: 34, negysajt: 35, tenger: 36, tonhal: 37,
};

const COUNT: Partial<Record<Topping, number>> = {
  kukorica: 18, erospista: 16, tejfol: 9, tojas: 2, oliva: 10, tenger: 6, parmezan: 12,
  duplasajt: 14, negysajt: 14, paradicsom: 7, szalami: 8, kolbasz: 9, feta: 10,
};

function Piece({ t }: { t: Topping }) {
  switch (t) {
    case "paradicsom":
      return (
        <g>
          <circle r="15" fill="#cf3b26" />
          <circle r="11" fill="#e05a3c" />
          <ellipse cx="-4" cy="-3" rx="2.4" ry="1.5" fill="#f3c57d" />
          <ellipse cx="4" cy="-2" rx="2.4" ry="1.5" fill="#f3c57d" />
          <ellipse cx="0" cy="5" rx="2.4" ry="1.5" fill="#f3c57d" />
        </g>
      );
    case "mozzarella":
      return <path d="M-13 -2c2-8 14-10 18-4 6 2 5 11-2 12-5 4-15 2-16-8z" fill="#fffaf0" opacity="0.95" />;
    case "sonka":
      return <rect x="-12" y="-8" width="24" height="16" rx="5" fill="#e79c9a" stroke="#cf7f7d" strokeWidth="1.2" />;
    case "gomba":
      return <path d="M-12 1a12 10 0 0 1 24 0h-7v9h-10v-9z" fill="#dcc6a2" stroke="#a88a62" strokeWidth="1.4" />;
    case "kukorica":
      return <circle r="3.8" fill="#f3c22e" stroke="#d9a514" strokeWidth="0.8" />;
    case "csirke":
      return <rect x="-11" y="-4.5" width="22" height="9" rx="4.5" fill="#efd8ae" stroke="#cfae78" strokeWidth="1" />;
    case "gyros":
      return <rect x="-12" y="-4" width="24" height="8" rx="4" fill="#c98f55" stroke="#a36d38" strokeWidth="1" />;
    case "camembert":
      return <path d="M0 0L18 -7A19 19 0 0 1 18 7Z" fill="#fff8e6" stroke="#e0c995" strokeWidth="1.4" />;
    case "ananasz":
      return <path d="M-9 -6h18l-4 12h-10z" fill="#f5d24b" stroke="#ddb52a" strokeWidth="1" />;
    case "szalami":
      return (
        <g>
          <circle r="14" fill="#a5302f" />
          <circle cx="-5" cy="-4" r="1.8" fill="#eab4a6" />
          <circle cx="4" cy="-6" r="1.5" fill="#eab4a6" />
          <circle cx="5" cy="4" r="1.8" fill="#eab4a6" />
          <circle cx="-3" cy="6" r="1.4" fill="#eab4a6" />
        </g>
      );
    case "kolbasz":
      return (
        <g>
          <circle r="10" fill="#8e3b25" />
          <circle cx="-3" cy="-2" r="1.5" fill="#d9926f" />
          <circle cx="3" cy="3" r="1.4" fill="#d9926f" />
        </g>
      );
    case "hagyma":
      return <path d="M-11 4a12 12 0 0 1 22 0" fill="none" stroke="#9c5ea3" strokeWidth="3" strokeLinecap="round" />;
    case "tejfol":
      return <circle r="6" fill="#ffffff" opacity="0.92" />;
    case "pepperoni":
      return (
        <g>
          <ellipse rx="9" ry="6" fill="#c93a24" />
          <ellipse rx="5" ry="3" fill="#e9774f" />
        </g>
      );
    case "tojas":
      return (
        <g>
          <path d="M-24 -4c2-14 22-20 34-10 12 6 12 22-2 26-14 6-34 0-32-16z" fill="#fffdf6" />
          <circle cx="0" cy="0" r="9.5" fill="#f2b11d" />
          <circle cx="-3" cy="-3" r="2.5" fill="#f9d36b" />
        </g>
      );
    case "bacon":
      return (
        <g>
          <path d="M-16 0c4-6 8 6 12 0s8 6 12 0 6 4 8 2" fill="none" stroke="#a9524a" strokeWidth="7" strokeLinecap="round" />
          <path d="M-16 0c4-6 8 6 12 0s8 6 12 0 6 4 8 2" fill="none" stroke="#e8b0a0" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case "erospista":
      return <circle r="3" fill="#b9221a" />;
    case "jalapeno":
      return <circle r="7" fill="#a9cc74" stroke="#4e8a39" strokeWidth="3" />;
    case "brokkoli":
      return (
        <g>
          <rect x="-2" y="2" width="4" height="9" rx="2" fill="#7da34e" />
          <circle cx="-5" cy="-1" r="6" fill="#3f7a3a" />
          <circle cx="5" cy="-1" r="6" fill="#3f7a3a" />
          <circle cx="0" cy="-6" r="6" fill="#4b8b44" />
        </g>
      );
    case "oliva":
      return <circle r="6" fill="none" stroke="#2b2422" strokeWidth="3.6" />;
    case "feta":
      return <rect x="-5" y="-5" width="10" height="10" rx="1.5" fill="#fdfcf6" stroke="#e5ddc9" strokeWidth="1" />;
    case "parmezan":
      return <ellipse rx="9" ry="2.6" fill="#f3e2b0" />;
    case "duplasajt":
      return <path d="M-14 -3c3-8 15-9 19-3 7 3 5 12-3 12-6 4-16 1-16-9z" fill="#f7d77e" opacity="0.9" />;
    case "negysajt":
      return <path d="M-12 -2c2-7 13-8 16-2 6 2 4 10-3 10-5 3-13 1-13-8z" fill="#fbeec4" opacity="0.95" />;
    case "tenger":
      return <path d="M-8 6a10 10 0 1 1 14 -4" fill="none" stroke="#ef8f63" strokeWidth="6" strokeLinecap="round" />;
    case "tonhal":
      return <path d="M-9 -3c4-6 14-4 16 2 1 6-8 8-12 4-4 2-6-2-4-6z" fill="#c9a08e" />;
    case "ketchup":
      return null;
  }
}

/** Felülnézeti pizza, 32 cm-es méretjelöléssel */
export function PizzaArt({
  base,
  toppings,
  className = "",
}: {
  base: "paradicsomos" | "tejfölös";
  toppings: Topping[];
  className?: string;
}) {
  const cheese = scatter(7, 22, 140);
  return (
    <svg viewBox="0 0 400 440" className={className} role="img" aria-label={`Pizza ${base} alappal: ${toppings.join(", ")}`}>
      {/* méretjelölés */}
      <g stroke="var(--color-krem-2)" strokeWidth="1.2" opacity="0.7">
        <path d="M18 426h364M18 418v16M382 418v16" />
      </g>
      <text x="200" y="420" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--color-krem-2)" style={{ fontVariantNumeric: "tabular-nums" }}>
        Ø 32 cm
      </text>

      {/* tészta és perem */}
      <circle cx="200" cy="200" r="184" fill="#c98446" />
      <circle cx="200" cy="200" r="178" fill="#dfa25d" />
      {scatter(3, 26, 176).map((p, i) =>
        (p.x - 200) ** 2 + (p.y - 200) ** 2 > 162 ** 2 ? (
          <ellipse key={i} cx={p.x} cy={p.y} rx="4" ry="2.2" fill="#b8702f" opacity="0.55" transform={`rotate(${p.r} ${p.x} ${p.y})`} />
        ) : null,
      )}
      {/* alap */}
      <circle
        cx="200"
        cy="200"
        r="158"
        fill={base === "paradicsomos" ? "#b8361f" : "#f2e8d3"}
        className="transition-[fill] duration-500"
      />
      {/* sajt */}
      {cheese.map((p, i) => (
        <path
          key={i}
          d="M-16 -3c3-9 17-11 22-4 8 3 6 14-3 14-7 5-19 1-19-10z"
          fill={base === "paradicsomos" ? "#f4d27a" : "#f7dd8e"}
          opacity="0.88"
          transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}
        />
      ))}
      {/* feltétek */}
      {toppings.map((t) => {
        if (t === "ketchup") {
          return (
            <path
              key={t}
              className="topping"
              d="M78 150l40 30 36-34 40 34 38-34 40 34 38-34 22 18M88 250l38-30 40 34 38-34 40 34 38-34 30 26"
              fill="none"
              stroke="#b3261e"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        }
        if (t === "tojas") {
          return (
            <g key={t}>
              {[
                [150, 168, 20],
                [252, 236, -30],
              ].map(([x, y, r]) => (
                <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
                  <g className="topping">
                    <Piece t={t} />
                  </g>
                </g>
              ))}
            </g>
          );
        }
        const pts = scatter(SEEDS[t], COUNT[t] ?? 9);
        return (
          <g key={t}>
            {pts.map((p, i) => (
              <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}>
                <g className="topping" style={{ animationDelay: `${i * 18}ms` }}>
                  <Piece t={t} />
                </g>
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
}
