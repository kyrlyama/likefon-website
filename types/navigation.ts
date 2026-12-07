import type { LucideIcon } from "lucide-react";

// The label is a key in messages/*.json ("nav.catalog"), so the menu
// is translated where it is shown.
export type NavLink = {
  href: string;
  labelKey: "catalog" | "services" | "promotions" | "brands" | "contacts";
  icon: LucideIcon;
};
