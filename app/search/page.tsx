import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { CategoryGrid } from "@/components/CategoryGrid";
import { PageHeader } from "@/components/PageHeader";
import { SearchForm } from "@/components/SearchForm";
import { CallStoreLink } from "@/components/CallStoreLink";
import { searchCategories } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Search – Likefon Narva",
};

type SearchParams = Promise<{ q?: string | string[] }>;

// The page itself is static (heading), it can be prepared at build time.
// Only the results depend on the URL, so they are wrapped in <Suspense>:
// the static part shows instantly, results stream in after.
export default function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Container>
      <PageHeader title="Search" />
      <Suspense
        fallback={<p className="text-body text-neutral-500">Searching…</p>}
      >
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function SearchResults({ searchParams }: { searchParams: SearchParams }) {
  const { q } = await searchParams;
  // ?q=a&q=b gives an array, so take the first value.
  const query = (Array.isArray(q) ? q[0] : q) ?? "";
  const results = await searchCategories(query);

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
            {query
              ? `We didn't find "${query}" online, but we may have it in the store.`
              : "Type what you are looking for."}
          </p>
          <CallStoreLink />
        </div>
      )}
    </>
  );
}
