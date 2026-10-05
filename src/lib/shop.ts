import { featuredSlugs, type Product } from "./catalog";

export type SortKey = "featured" | "price-asc" | "price-desc" | "name";
export const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "name", label: "Name: A–Z" },
];
export const isSort = (s: unknown): s is SortKey => SORTS.some((x) => x.key === s);

export function sortProducts(items: Product[], key: SortKey): Product[] {
  const a = [...items];
  if (key === "price-asc") return a.sort((x, y) => x.price - y.price);
  if (key === "price-desc") return a.sort((x, y) => y.price - x.price);
  if (key === "name") return a.sort((x, y) => x.name.localeCompare(y.name));
  const rank = (p: Product) => { const i = featuredSlugs.indexOf(p.slug); return i === -1 ? 99 : i; };
  return a.sort((x, y) => rank(x) - rank(y));
}
