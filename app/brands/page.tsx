import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/PageHeader";
import { BrandList } from "@/components/BrandList";
import { CallStoreLink } from "@/components/CallStoreLink";
import { getBrands } from "@/lib/brands";

export const metadata: Metadata = {
  title: "Brands – Likefon Narva",
};

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <Container>
      <PageHeader
        title="Brands"
        description="Accessory brands we sell in both stores."
      />

      <div className="mb-8">
        <BrandList brands={brands} />
      </div>

      <div className="mb-10 flex flex-col items-start gap-4">
        <p className="text-body text-neutral-700">
          Looking for a brand that isn&apos;t here? Ask us.
        </p>
        <CallStoreLink />
      </div>
    </Container>
  );
}
