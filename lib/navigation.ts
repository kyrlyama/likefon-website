import { Award, LayoutGrid, MapPin, Tag, Wrench } from "lucide-react";
import type { NavLink } from "@/types/navigation";

export type { NavLink };

// href without the language: the i18n Link adds /en, /ru or /et.
export const navLinks: NavLink[] = [
  { href: "/catalog", labelKey: "catalog", icon: LayoutGrid },
  { href: "/services", labelKey: "services", icon: Wrench },
  { href: "/promotions", labelKey: "promotions", icon: Award },
  { href: "/brands", labelKey: "brands", icon: Tag },
  { href: "/contacts", labelKey: "contacts", icon: MapPin },
];
