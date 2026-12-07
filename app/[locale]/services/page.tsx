import { MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/PageHeader";
import { ServiceGroupList } from "@/components/ServiceGroupList";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getServiceGroups } from "@/lib/services";
import { getPageMetadata } from "@/lib/metadata";
import { STORE_PHONE } from "@/lib/contact";
import { resolveLocale } from "@/i18n/locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services">) {
  const locale = await resolveLocale(params);
  return getPageMetadata(locale, "services", "/services");
}

export default async function ServicesPage({
  params,
}: PageProps<"/[locale]/services">) {
  const locale = await resolveLocale(params);
  const [groups, t] = await Promise.all([
    getServiceGroups(locale),
    getTranslations({ locale }),
  ]);

  return (
    // pb-28 on phones: space for the fixed action bar, so it never
    // covers the last price.
    <div className="pb-28 lg:pb-16">
      <Container>
        <PageHeader
          title={t("services.title")}
          description={t("services.description")}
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
          {t("common.call")}
        </ButtonLink>
        <ButtonLink href="/contacts" variant="secondary" className="flex-1">
          <MapPin className="size-5" aria-hidden="true" />
          {t("common.directions")}
        </ButtonLink>
      </div>
    </div>
  );
}
