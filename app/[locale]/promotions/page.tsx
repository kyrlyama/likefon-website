import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/PageHeader";
import { PromotionBanner } from "@/components/PromotionBanner";
import { CallStoreLink } from "@/components/CallStoreLink";
import { getActivePromotions } from "@/lib/promotions";
import { getPageMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/i18n/locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/promotions">) {
  const locale = await resolveLocale(params);
  return getPageMetadata(locale, "promotions", "/promotions");
}

export default async function PromotionsPage({
  params,
}: PageProps<"/[locale]/promotions">) {
  const locale = await resolveLocale(params);
  const [promotions, t] = await Promise.all([
    getActivePromotions(locale),
    getTranslations({ locale, namespace: "promotions" }),
  ]);

  return (
    <Container>
      <PageHeader title={t("title")} />

      {promotions.length > 0 ? (
        <ul className="mb-10 flex max-w-3xl flex-col gap-6">
          {promotions.map((promotion, index) => (
            <li key={promotion.id}>
              <PromotionBanner promotion={promotion} preload={index === 0} />
            </li>
          ))}
        </ul>
      ) : (
        // Empty state: explain + next step, never a dead end.
        <div className="surface mb-10 max-w-3xl p-6">
          <p className="mb-4 text-body text-neutral-700">{t("empty")}</p>
          <CallStoreLink />
        </div>
      )}
    </Container>
  );
}
