import Image from "next/image";
import Link from "next/link";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-6 sm:px-10 ${className}`}>{children}</div>;
}

export function SectionHead({
  title,
  lead,
  tone = "light",
  className = "",
  as: Tag = "h2",
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2";
}) {
  const dark = tone === "dark";
  return (
    <div className={`max-w-3xl ${className}`}>
      <Tag className={`display text-balance text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] ${dark ? "text-krem" : "text-ink"}`}>
        {title}
      </Tag>
      {lead && (
        <p className={`mt-6 max-w-2xl text-pretty text-lg leading-relaxed ${dark ? "text-krem-2" : "text-ink-2"}`}>{lead}</p>
      )}
    </div>
  );
}

/** Aloldalak fejléce: teljes szélességű fotó, alul nagy cím.
 *  Minimum magasság (nem fix), így hosszú cím esetén a szakasz nő, és a cím nem csúszik a fejléc alá. */
export function PageHero({
  title,
  lead,
  image,
  alt,
  crumb,
  position = "center",
  children,
}: {
  title: string;
  lead?: React.ReactNode;
  image: string;
  alt: string;
  crumb: string;
  position?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="on-dark relative isolate flex min-h-[600px] items-end overflow-hidden bg-csoki sm:min-h-[680px] lg:min-h-[82svh]">
      <Image
        data-hero-image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="hero-zoom -z-20 object-cover"
        style={{ objectPosition: position }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(20,16,13,0.94)_0%,rgba(20,16,13,0.62)_40%,rgba(20,16,13,0.25)_70%,rgba(20,16,13,0.6)_100%)]"
      />
      <Container className="hero-rise max-w-[1480px] pb-12 pt-36 sm:pb-16 sm:pt-44 lg:pb-20">
        <nav aria-label="Morzsamenü" className="mb-6 flex items-center gap-3 text-sm text-krem/75">
          <Link href="/" className="py-2.5 transition-colors hover:text-white">
            Főoldal
          </Link>
          <span aria-hidden="true" className="h-px w-6 bg-krem/40" />
          <span className="text-krem">{crumb}</span>
        </nav>
        <h1 className="display max-w-[16ch] text-balance text-[clamp(2.8rem,6.4vw,6.6rem)] leading-[1] text-white">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-krem sm:text-xl">{lead}</p>}
        {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </section>
  );
}

/** Fotó nélküli aloldalak teteje: sötét sáv, hogy a fejléc alatt legyen hely */
export function PlainHero({ title, lead, crumb }: { title: React.ReactNode; lead?: React.ReactNode; crumb: string }) {
  return (
    <section className="on-dark bg-csoki text-krem">
      <Container className="pb-16 pt-40 sm:pb-20 sm:pt-48">
        <nav aria-label="Morzsamenü" className="mb-6 flex items-center gap-3 text-sm text-krem/75">
          <Link href="/" className="py-2.5 transition-colors hover:text-white">
            Főoldal
          </Link>
          <span aria-hidden="true" className="h-px w-6 bg-krem/40" />
          <span className="text-krem">{crumb}</span>
        </nav>
        <h1 className="display max-w-4xl text-balance text-[clamp(2.8rem,6.4vw,6rem)] leading-[1] text-white">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-krem-2">{lead}</p>}
      </Container>
    </section>
  );
}
