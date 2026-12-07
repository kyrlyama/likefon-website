import type { Category, CategoryData } from "@/types/category";
import type { Locale } from "@/types/i18n";
import { categories } from "@/data/categories";

// Picks one language from the stored data, so components get plain strings.
function localize(category: CategoryData, locale: Locale): Category {
  return {
    slug: category.slug,
    name: category.name[locale],
    image: category.image,
    items: category.items.map((item) => item[locale]),
  };
}

export async function getCategories(locale: Locale): Promise<Category[]> {
  return categories.map((category) => localize(category, locale));
}

// Searches category names in the language of the page.
export async function searchCategories(
  query: string,
  locale: Locale,
): Promise<Category[]> {
  const normalized = query.trim().toLocaleLowerCase(locale);
  if (!normalized) return [];

  return categories
    .filter((category) =>
      category.name[locale].toLocaleLowerCase(locale).includes(normalized),
    )
    .map((category) => localize(category, locale));
}
