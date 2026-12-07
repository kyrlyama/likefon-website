import type {
  Service,
  ServiceData,
  ServiceGroup,
  ServiceGroupId,
} from "@/types/service";
import type { Locale } from "@/types/i18n";
import { services, serviceGroupTitles } from "@/data/services";

function localize(service: ServiceData, locale: Locale): Service {
  return { ...service, name: service.name[locale] };
}

export async function getServices(locale: Locale): Promise<Service[]> {
  return services.map((service) => localize(service, locale));
}

// Turns the flat list into groups, in the order of serviceGroupTitles.
// The data stays flat because a database table is flat too (Phase 2):
// one "services" table with a "group" column.
export async function getServiceGroups(
  locale: Locale,
): Promise<ServiceGroup[]> {
  const groupIds = Object.keys(serviceGroupTitles) as ServiceGroupId[];

  return groupIds
    .map((id) => ({
      id,
      title: serviceGroupTitles[id][locale],
      services: services
        .filter((service) => service.group === id)
        .map((service) => localize(service, locale)),
    }))
    .filter((group) => group.services.length > 0); // hide empty groups
}
