import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/PageHeader";
import { SearchForm } from "@/components/SearchForm";
import { CallStoreLink } from "@/components/CallStoreLink";
import { HeroCarousel } from "@/components/HeroCarousel";
import { getHeroSlides } from "@/lib/hero";
import { getPageMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/i18n/locale";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  return getPageMetadata(locale, "home", "/");
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const [slides, t] = await Promise.all([
    getHeroSlides(locale),
    getTranslations({ locale, namespace: "home" }),
  ]);

  return (
    <Container>
      <PageHeader title={t("title")} description={t("description")} />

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
          {t("glassTitle")}
        </h2>
        <p className="mb-4 text-body text-neutral-700">{t("glassText")}</p>
        <CallStoreLink />
      </section>
    </Container>
  );
}
