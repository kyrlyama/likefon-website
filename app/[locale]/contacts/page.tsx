import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/PageHeader";
import { StoreCard } from "@/components/StoreCard";
import { getStores } from "@/lib/stores";
import { getPageMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/i18n/locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contacts">) {
  const locale = await resolveLocale(params);
  return getPageMetadata(locale, "contacts", "/contacts");
}

export default async function ContactsPage({
  params,
}: PageProps<"/[locale]/contacts">) {
  const locale = await resolveLocale(params);
  const [stores, t] = await Promise.all([
    getStores(locale),
    getTranslations({ locale, namespace: "contacts" }),
  ]);

  return (
    <Container>
      <PageHeader title={t("title")} />
      <ul className="mb-12 grid gap-6 md:grid-cols-2 lg:gap-8">
        {stores.map((store) => (
          <li key={store.id}>
            <StoreCard store={store} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
