"use client";

import { useState } from "react";

type Language = "en" | "et" | "ru";

type LanguageSwitcherProps = {
  // sm: laptop header, same 40px height as the "Call the store" button.
  // md: mobile menu, 44px+ touch targets.
  size?: "sm" | "md";
};

const languages: { code: Language; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "et", label: "ET" },
  { code: "ru", label: "RU" },
];

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-11 px-4 text-body",
};

export function LanguageSwitcher({ size = "md" }: LanguageSwitcherProps) {
  const [current, setCurrent] = useState<Language>("en");

  return (
    // Segmented control: grey track (inset surface), the active language is
    // a white segment with a border. No shadow: it does not float.
    <div
      role="group"
      aria-label="Language"
      className="grid grid-cols-3 gap-1 rounded-control bg-neutral-100 p-1"
    >
      {languages.map((language) => {
        const isActive = language.code === current;

        return (
          <button
            key={language.code}
            type="button"
            aria-pressed={isActive}
            onClick={() => setCurrent(language.code)}
            className={`rounded-tag font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 ${sizes[size]} ${
              isActive
                ? "border border-neutral-300 bg-white text-neutral-900"
                : "border border-transparent text-neutral-700 hover:text-neutral-900"
            }`}
          >
            {language.label}
          </button>
        );
      })}
    </div>
  );
}
