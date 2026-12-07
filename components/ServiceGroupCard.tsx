import { useTranslations } from "next-intl";
import type { ServiceGroup } from "@/types/service";
import { formatPrice } from "@/lib/format";

type ServiceGroupCardProps = {
  group: ServiceGroup;
};

type Labels = { inStore: string; free: string };

function priceLabel(labels: Labels, price?: number): string {
  if (price === undefined) return labels.inStore;
  if (price === 0) return labels.free;
  return formatPrice(price);
}

// A price list, not one card per service: 27 cards would be a very long
// scroll on a phone. Rows with dividers are easier to scan, like a menu.
// No icon tile next to the title (NO-AI-LOOK #15): the group title already
// says what it is, and a coloured icon in every card is template decoration.
export function ServiceGroupCard({ group }: ServiceGroupCardProps) {
  const t = useTranslations("services");
  const labels = { inStore: t("inStore"), free: t("free") };
  const headingId = `services-${group.id}`;

  return (
    <section aria-labelledby={headingId} className="surface p-4 lg:p-6">
      <h2
        id={headingId}
        className="mb-2 text-h2 font-extrabold tracking-tight text-neutral-900"
      >
        {group.title}
      </h2>

      <ul>
        {group.services.map((service) => (
          <li
            key={service.id}
            className="flex items-baseline justify-between gap-4 border-t border-neutral-200 py-3"
          >
            <span className="text-body text-neutral-900">{service.name}</span>
            {/* tabular-nums: all digits have the same width, prices line up.
                neutral-900, not blue: blue is for actions, a price is not
                clickable. */}
            <span className="shrink-0 font-bold text-neutral-900 tabular-nums">
              {priceLabel(labels, service.price)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
