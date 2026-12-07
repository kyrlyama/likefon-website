import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/PageHeader";
import { CategoryGrid } from "@/components/CategoryGrid";
import { getCategories } from "@/lib/categories";
import { getPageMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/i18n/locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/catalog">) {
  const locale = await resolveLocale(params);
  return getPageMetadata(locale, "catalog", "/catalog");
}

// The page stays a Server Component: it loads the data on the server.
// Only CategoryGrid runs in the browser, because it needs useState.
export default async function CatalogPage({
  params,
}: PageProps<"/[locale]/catalog">) {
  const locale = await resolveLocale(params);
  const [categories, t] = await Promise.all([
    getCategories(locale),
    getTranslations({ locale, namespace: "catalog" }),
  ]);

  return (
    <Container>
      <PageHeader title={t("title")} description={t("description")} />
      <CategoryGrid categories={categories} />
    </Container>
  );
}
