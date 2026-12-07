import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/PageHeader";
import { ServiceGroupList } from "@/components/ServiceGroupList";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getServiceGroups } from "@/lib/services";
import { STORE_PHONE } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Services and prices – Likefon Narva",
};

export default async function ServicesPage() {
  const groups = await getServiceGroups();

  return (
    // pb-28 on phones: space for the fixed action bar, so it never
    // covers the last price.
    <div className="pb-28 lg:pb-16">
      <Container>
        <PageHeader
          title="Services"
          description="Prices for our services. Don't see what you need? Ask us in the store."
        />
        <ServiceGroupList groups={groups} />
      </Container>

      {/* Phone only: a fixed bar at the bottom, reachable with the thumb.
          Full width, solid white, top border. It really sits above the page,
          so it gets shadow-overlay. Laptop: hidden, "Call the store" is in
          the header. */}
      <div className="fixed inset-x-0 bottom-0 z-10 flex gap-2 border-t border-neutral-200 bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-overlay lg:hidden">
        <ButtonLink href={`tel:${STORE_PHONE}`} className="flex-1">
          <Phone className="size-5" aria-hidden="true" />
          Call
        </ButtonLink>
        <ButtonLink href="/contacts" variant="secondary" className="flex-1">
          <MapPin className="size-5" aria-hidden="true" />
          Directions
        </ButtonLink>
      </div>
    </div>
  );
}
