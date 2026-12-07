import type { Brand } from "@/types/brand";

type BrandListProps = {
  brands: Brand[];
};

// A calm grid of brand names instead of a floating "cloud" over blurred
// blobs (NO-AI-LOOK #7, #12). A 35–60 customer scans a grid in seconds;
// moving words are hard to read. When the client sends real logos, put an
// <Image alt={brand.name}> inside each tile instead of the text.
export function BrandList({ brands }: BrandListProps) {
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {brands.map((brand) => (
        <li
          key={brand.id}
          className="surface flex h-20 items-center justify-center px-4 text-h2 font-bold text-neutral-900"
        >
          {brand.name}
        </li>
      ))}
    </ul>
  );
}
