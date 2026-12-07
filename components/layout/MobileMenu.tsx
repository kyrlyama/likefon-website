"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Menu, Phone, X } from "lucide-react";
import { navLinks } from "@/lib/navigation";
import { STORE_PHONE } from "@/lib/contact";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/Logo";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600";

export function MobileMenu() {
  const t = useTranslations();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      {/* Secondary style: solid blue is only for Call / Directions. */}
      <button
        type="button"
        aria-label={t("mobileMenu.open")}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(true)}
        className={`flex size-11 items-center justify-center rounded-control border border-neutral-300 text-neutral-900 hover:bg-neutral-100 ${focusRing}`}
      >
        <Menu className="size-6" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50"
          // Escape closes the menu, like every dialog on the web.
          onKeyDown={(event) => {
            if (event.key === "Escape") setIsOpen(false);
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-neutral-900/30"
            onClick={() => setIsOpen(false)}
          />

          {/* The drawer really floats above the page, so it is the one
              place that gets shadow-overlay. */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("mobileMenu.label")}
            className="absolute inset-y-0 right-0 flex w-5/6 max-w-sm flex-col gap-6 overflow-y-auto bg-white p-4 shadow-overlay"
          >
            <div className="flex h-12 items-center justify-between">
              <Logo className="text-h1" />
              <button
                type="button"
                aria-label={t("mobileMenu.close")}
                autoFocus
                onClick={() => setIsOpen(false)}
                className={`flex size-11 items-center justify-center rounded-control text-neutral-900 hover:bg-neutral-100 ${focusRing}`}
              >
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label={t("nav.mobileLabel")}>
              <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
                {navLinks.map((link) => {
                  const Icon = link.icon;

                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex min-h-12 items-center gap-3 px-2 text-body font-semibold text-neutral-900 hover:bg-neutral-50 ${focusRing}`}
                      >
                        <Icon
                          className="size-5 text-neutral-500"
                          aria-hidden="true"
                        />
                        {t(`nav.${link.labelKey}`)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <LanguageSwitcher />

            <div className="mt-auto flex flex-col gap-2">
              <ButtonLink href={`tel:${STORE_PHONE}`}>
                <Phone className="size-5" aria-hidden="true" />
                {t("common.callStore")}
              </ButtonLink>
              <p className="text-center text-caption text-neutral-500">
                {t("common.storesShort")}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
