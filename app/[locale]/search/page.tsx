import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { CategoryGrid } from "@/components/CategoryGrid";
import { PageHeader } from "@/components/PageHeader";
import { SearchForm } from "@/components/SearchForm";
import { CallStoreLink } from "@/components/CallStoreLink";
import { searchCategories } from "@/lib/categories";
import { getPageMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/i18n/locale";
import type { Locale } from "@/types/i18n";

type SearchParams = Promise<{ q?: string | string[] }>;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/search">) {
  const locale = await resolveLocale(params);
  return getPageMetadata(locale, "search", "/search");
}

// The page itself is static (heading), it can be prepared at build time.
// Only the results depend on the URL, so they are wrapped in <Suspense>:
// the static part shows instantly, results stream in after.
export default async function SearchPage({
  params,
  searchParams,
}: PageProps<"/[locale]/search">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "search" });

  return (
    <Container>
      <PageHeader title={t("title")} />
      <Suspense
        fallback={
          <p className="text-body text-neutral-500">{t("searching")}</p>
        }
      >
        <SearchResults locale={locale} searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function SearchResults({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: SearchParams;
}) {
  const { q } = await searchParams;
  // ?q=a&q=b gives an array, so take the first value.
  const query = (Array.isArray(q) ? q[0] : q) ?? "";
  const [results, t] = await Promise.all([
    searchCategories(query, locale),
    getTranslations({ locale, namespace: "search" }),
  ]);

  return (
    <>
      <div className="mb-8 max-w-3xl">
        <SearchForm defaultValue={query} />
      </div>

      {results.length > 0 ? (
        <CategoryGrid categories={results} />
      ) : (
        // Never a dead end: explain and offer the next step.
        <div className="surface mb-10 max-w-3xl p-6">
          <p className="mb-4 text-body text-neutral-700">
            {query ? t("notFound", { query }) : t("empty")}
          </p>
          <CallStoreLink />
        </div>
      )}
    </>
  );
}
