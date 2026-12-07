import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/PageHeader";
import { SearchForm } from "@/components/SearchForm";
import { CallStoreLink } from "@/components/CallStoreLink";
import { HeroCarousel } from "@/components/HeroCarousel";
import { getHeroSlides } from "@/lib/hero";

export default async function Home() {
  const slides = await getHeroSlides();

  return (
    <Container>
      <PageHeader
        title="Phone accessories in Narva"
        description="Cases, screen protectors, chargers and repairs in two stores."
      />

      <HeroCarousel slides={slides} />

      <div className="mb-10 max-w-3xl">
        <SearchForm />
      </div>

      {/* A solid card, so the offer reads as one block with its action. */}
      <section
        aria-labelledby="glass-heading"
        className="surface mb-10 max-w-3xl p-4 md:p-6"
      >
        <h2
          id="glass-heading"
          className="mb-2 text-h2 font-bold text-neutral-900"
        >
          Free glass installation
        </h2>
        <p className="mb-4 text-body text-neutral-700">
          We install screen protectors in the store.
        </p>
        <CallStoreLink />
      </section>
    </Container>
  );
}
