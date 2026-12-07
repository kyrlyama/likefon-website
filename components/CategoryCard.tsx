import Image from "next/image";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Category } from "@/types/category";

type CategoryCardProps = {
  category: Category;
  isOpen: boolean;
  onToggle: () => void;
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600";

// No 3D tilt, no glass, no floating photo (NO-AI-LOOK #10, #12).
// The card is a white surface. Hover only changes the border color, because
// the card is clickable. That is enough to say "you can press me".
// No "use client" here: the parent (CategoryGrid) is already a client
// component, and this file has no hooks or browser-only code of its own.
export function CategoryCard({
  category,
  isOpen,
  onToggle,
}: CategoryCardProps) {
  const t = useTranslations("catalog");
  const panelId = `category-${category.slug}`;

  if (!isOpen) {
    return (
      <button
        type="button"
        id={`${panelId}-toggle`}
        onClick={onToggle}
        aria-expanded={false}
        aria-controls={panelId}
        className={`flex w-full flex-col overflow-hidden rounded-card border-2 border-transparent bg-white text-left transition-colors hover:border-primary-500 active:border-primary-700 active:bg-primary-50 ${focusRing}`}
      >
        {/* Inset surface behind the photo: product photos have different
            backgrounds, the grey box makes all cards look the same size. */}
        <span className="relative block aspect-square w-full bg-neutral-100">
          <Image
            src={category.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw"
            className="object-contain p-3"
          />
        </span>
        <span className="px-3 py-3 text-body font-semibold text-neutral-900">
          {category.name}
        </span>
      </button>
    );
  }

  return (
    <article
      id={panelId}
      aria-labelledby={`${panelId}-title`}
      className="relative flex h-full flex-col gap-4 rounded-card border-2 border-primary-700 bg-white p-4 md:p-6"
    >
      <button
        type="button"
        id={`${panelId}-close`}
        onClick={onToggle}
        aria-label={t("close", { category: category.name })}
        className={`absolute top-2 right-2 z-10 flex size-11 items-center justify-center rounded-control bg-white text-neutral-900 hover:bg-neutral-100 ${focusRing}`}
      >
        <X className="size-5" aria-hidden="true" />
      </button>

      <div className="relative h-56 rounded-control bg-neutral-100 md:h-72">
        <Image
          src={category.image}
          alt=""
          fill
          sizes="(min-width: 768px) 560px, 100vw"
          className="object-contain p-4"
        />
      </div>

      <div>
        <h2
          id={`${panelId}-title`}
          className="mb-2 text-h2 font-bold text-neutral-900"
        >
          {category.name}
        </h2>
        {/* A plain list with dividers instead of checkmarks (NO-AI-LOOK #22):
            these are product types, not "features". */}
        <ul className="divide-y divide-neutral-200 sm:columns-2 sm:gap-6 sm:divide-y-0">
          {category.items.map((item) => (
            <li key={item} className="py-2 text-body text-neutral-900">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-auto text-body text-neutral-700">{t("askFit")}</p>
    </article>
  );
}
