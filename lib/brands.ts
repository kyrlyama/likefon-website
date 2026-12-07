import type { Brand } from "@/types/brand";
import { brands } from "@/data/brands";

export async function getBrands(): Promise<Brand[]> {
  return brands;
}
