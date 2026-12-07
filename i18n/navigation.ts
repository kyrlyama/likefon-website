import { createNavigation } from "next-intl/navigation";
import { routing } from "@/i18n/routing";

// Same API as next/link and next/navigation, but the links get the
// current language prefix by themselves: href="/services" -> /ru/services.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
