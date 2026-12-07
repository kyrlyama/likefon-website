import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/PageHeader";
import { BrandList } from "@/components/BrandList";
import { CallStoreLink } from "@/components/CallStoreLink";
import { getBrands } from "@/lib/brands";
import { getPageMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/i18n/locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/brands">) {
  const locale = await resolveLocale(params);
  return getPageMetadata(locale, "brands", "/brands");
}

export default async function BrandsPage({
  params,
}: PageProps<"/[locale]/brands">) {
  const locale = await resolveLocale(params);
  const [brands, t] = await Promise.all([
    getBrands(),
    getTranslations({ locale, namespace: "brands" }),
  ]);

  return (
    <Container>
      <PageHeader title={t("title")} description={t("description")} />

      <div className="mb-8">
        <BrandList brands={brands} />
      </div>

      <div className="mb-10 flex flex-col items-start gap-4">
        <p className="text-body text-neutral-700">{t("ask")}</p>
        <CallStoreLink />
      </div>
    </Container>
  );
}
