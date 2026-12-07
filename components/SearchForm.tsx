import { Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getPathname } from "@/i18n/navigation";

type SearchFormProps = {
  defaultValue?: string;
};

// A plain HTML form: the browser opens /en/search?q=... by itself,
// so no useState and no "use client" are needed.
export function SearchForm({ defaultValue = "" }: SearchFormProps) {
  const t = useTranslations("search");
  const locale = useLocale();

  return (
    <form
      action={getPathname({ locale, href: "/search" })}
      role="search"
      className="flex flex-col gap-4"
    >
      <div className="relative">
        <label htmlFor="search" className="sr-only">
          {t("label")}
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-neutral-500"
        />
        <input
          id="search"
          name="q"
          type="search"
          defaultValue={defaultValue}
          placeholder={t("placeholder")}
          className="h-12 w-full rounded-control border border-neutral-300 bg-white pr-4 pl-12 text-body text-neutral-900 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
        />
      </div>
      <button
        type="submit"
        className="h-12 self-start rounded-control border border-neutral-300 bg-white px-8 text-body font-semibold text-neutral-900 hover:border-neutral-500 active:bg-primary-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
      >
        {t("submit")}
      </button>
    </form>
  );
}
