import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/PageHeader";
import { PromotionBanner } from "@/components/PromotionBanner";
import { CallStoreLink } from "@/components/CallStoreLink";
import { getActivePromotions } from "@/lib/promotions";

export const metadata: Metadata = {
  title: "Promotions – Likefon Narva",
};

export default async function PromotionsPage() {
  const promotions = await getActivePromotions();

  return (
    <Container>
      <PageHeader title="Promotions" />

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
          <p className="mb-4 text-body text-neutral-700">
            No active offers right now. Ask in the store, we often have
            discounts on cases and glass.
          </p>
          <CallStoreLink />
        </div>
      )}
    </Container>
  );
}
