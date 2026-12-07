import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/PageHeader";
import { CategoryGrid } from "@/components/CategoryGrid";
import { getCategories } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Catalog – Likefon Narva",
};

// The page stays a Server Component: it loads the data on the server.
// Only CategoryGrid runs in the browser, because it needs useState.
export default async function CatalogPage() {
  const categories = await getCategories();

  return (
    <Container>
      <PageHeader
        title="Catalog"
        description="Tap a category to see what we have in the store."
      />
      <CategoryGrid categories={categories} />
    </Container>
  );
}
