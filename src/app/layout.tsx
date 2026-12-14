import type { Metadata, Viewport } from "next";
import { Fraunces, Jost } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { IntroLoader } from "@/components/intro-loader";
import { company, hours } from "@/lib/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const SITE = "https://hangonyipizzeria.hu";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Hangonyi Pizzéria és Vendégház, étterem 1735-ben emelt falak közt",
    template: "%s | Hangonyi Pizzéria",
  },
  description:
    "Kézműves pizza, sültek és házi rétes egy 1735-ös kúria boltíves termében, vendégház három szobával és a Kamrakincsek rézüstben főzött lekvárjai Hangonyon. Asztalfoglalás és rendelés: +36 70 60 80 811.",
  openGraph: {
    type: "website",
    locale: "hu_HU",
    siteName: company.name,
    images: [{ url: "/images/foto/boltiv-terem.jpg", width: 2800, height: 1870 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#1c1713",
};

const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: company.name,
  servesCuisine: ["Pizza", "Magyar"],
  telephone: company.phone.display,
  email: company.email,
  url: SITE,
  image: `${SITE}/images/foto/boltiv-terem.jpg`,
  priceRange: "$$",
  acceptsReservations: true,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rákóczi út 93.",
    addressLocality: company.address.city,
    postalCode: company.address.zip,
    addressCountry: "HU",
  },
  geo: { "@type": "GeoCoordinates", latitude: 48.226607, longitude: 20.202441 },
  openingHoursSpecification: hours
    .map((d, i) =>
      d.open === null || d.close === null
        ? null
        : { "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${DAYS[i]}`, opens: hhmm(d.open), closes: hhmm(d.close) },
    )
    .filter(Boolean),
  sameAs: [company.links.facebook],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hu" className={`${fraunces.variable} ${jost.variable} h-full`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <a
          href="#tartalom"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink focus:shadow-lg"
        >
          Ugrás a tartalomra
        </a>
        <IntroLoader />
        <Header />
        <main id="tartalom" className="flex-1">
          {children}
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
