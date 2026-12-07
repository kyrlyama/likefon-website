import type { LocalizedText } from "@/types/i18n";

export type ServiceGroupId =
  "setup" | "memory" | "cleaning" | "software" | "repairs";

// How a service is stored in /data: the name in all languages.
export type ServiceData = {
  id: string;
  name: LocalizedText;
  group: ServiceGroupId;
  // A number, not "5 €": we can format, sort and validate numbers.
  // Optional (?) because repairs have no fixed price.
  price?: number;
};

// What components get from lib: the name already in one language.
export type Service = Omit<ServiceData, "name"> & {
  name: string;
};

export type ServiceGroup = {
  id: ServiceGroupId;
  title: string;
  services: Service[];
};
