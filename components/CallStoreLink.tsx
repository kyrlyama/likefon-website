import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { STORE_PHONE } from "@/lib/contact";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function CallStoreLink() {
  const t = useTranslations("common");

  return (
    <ButtonLink href={`tel:${STORE_PHONE}`}>
      <Phone className="size-5" aria-hidden="true" />
      {t("callStore")}
    </ButtonLink>
  );
}
