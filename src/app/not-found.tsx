import { Container } from "@/components/page-hero";
import { PillLink } from "@/components/pill-link";
import { TulipMark } from "@/components/tornac";

export default function NotFound() {
  return (
    <section className="on-dark flex min-h-[80svh] items-center bg-csoki pb-24 pt-40 text-krem">
      <Container className="max-w-3xl text-center">
        <TulipMark className="mx-auto w-16 text-tornac" />
        <h1 className="display mt-6 text-[clamp(2.4rem,6vw,4.4rem)] leading-[1] text-white">Ez az ajtó zárva</h1>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-krem-2">
          A keresett oldal nem létezik, vagy a régi honlappal együtt elköltözött. A főoldalról mindent megtalál.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <PillLink href="/" variant="red">Főoldal</PillLink>
          <PillLink href="/etlap" variant="honey">
            Étlap
          </PillLink>
        </div>
      </Container>
    </section>
  );
}
