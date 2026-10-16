import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { ProductCard } from "@/components/ProductCard";
import { SearchBar } from "@/components/SearchBar";
import { getProducts } from "@/server-fns/products";
import { getCategories } from "@/server-fns/categories";
import type { Product } from "@/data/products";

const searchSchema = z.object({
  category: z.string().optional(),
});

export const Route = createFileRoute("/products")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Products — Aakash Furniture" },
      {
        name: "description",
        content:
          "Browse the complete Aakash Furniture catalog. Filter by category and search by product name or code.",
      },
      { property: "og:title", content: "Products — Aakash Furniture" },
      { property: "og:description", content: "Browse our complete furniture catalog." },
    ],
  }),
  loader: async () => {
    const [products, categories] = await Promise.all([getProducts(), getCategories()]);
    return { products, categories };
  },
  component: ProductsPage,
});

function ProductsPage() {
  const { products, categories } = Route.useLoaderData();
  const { category } = Route.useSearch();
  const navigate = useNavigate({ from: "/products" });
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p: { category: string; productName: string; productCode: string; description?: string }) => {
        if (category && p.category !== category) return false;
        if (
          q &&
          !(
            p.productName.toLowerCase().includes(q) ||
            p.productCode.toLowerCase().includes(q) ||
            (p.description && p.description.toLowerCase().includes(q))
          )
        ) {
          return false;
        }
        return true;
      },
    );
  }, [query, category, products]);

  const selectCategory = (catName?: string) => {
    navigate({ search: catName ? { category: catName } : {} });
  };

  const clearAllFilters = () => {
    setQuery("");
    navigate({ search: {} });
  };

  const hasActiveFilters = Boolean(category || query.trim());

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      {/* Header */}
      <header className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
          Showroom Catalog
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-primary">
          {category ? `${category}` : "Our Furniture Collection"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          {category
            ? `Showing all available ${category.toLowerCase()} designs. Custom dimensions and colorways available on order.`
            : `Browse ${products.length} handcrafted models across living, dining, and bedroom furniture.`}
        </p>
      </header>

      {/* Search & Mobile Filter Bar */}
      <div className="mb-6 flex flex-col sm:flex-row gap-3 items-stretch">
        <SearchBar value={query} onChange={setQuery} />

        <div className="sm:w-56 shrink-0">
          <select
            value={category ?? ""}
            onChange={(e) => selectCategory(e.target.value || undefined)}
            className="w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-secondary focus:ring-2 focus:ring-secondary/15"
          >
            <option value="">All Categories ({products.length})</option>
            {categories.map((c: { name: string }) => {
              const count = products.filter((p: Product) => p.category === c.name).length;
              return (
                <option key={c.name} value={c.name}>
                  {c.name} ({count})
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {/* Category Pills Slider */}
      <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2 hide-scrollbar">
        <button
          onClick={() => selectCategory(undefined)}
          className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
            !category
              ? "bg-primary text-primary-foreground shadow-xs"
              : "border border-border bg-card text-muted-foreground hover:border-secondary/60 hover:text-foreground"
          }`}
        >
          All ({products.length})
        </button>
        {categories.map((c: { name: string }) => {
          const isSelected = category === c.name;
          const count = products.filter((p: Product) => p.category === c.name).length;
          return (
            <button
              key={c.name}
              onClick={() => selectCategory(isSelected ? undefined : c.name)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                isSelected
                  ? "bg-secondary text-secondary-foreground shadow-xs"
                  : "border border-border bg-card text-muted-foreground hover:border-secondary/60 hover:text-foreground"
              }`}
            >
              {c.name} {count > 0 && <span className="opacity-70 ml-1">({count})</span>}
            </button>
          );
        })}
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-muted-foreground font-medium">Filtered by:</span>
          {category && (
            <span className="inline-flex items-center gap-1 rounded-md border border-secondary/30 bg-secondary/10 px-2.5 py-1 font-medium text-secondary">
              Category: {category}
              <button
                onClick={() => selectCategory(undefined)}
                className="hover:text-amber-900 ml-1 text-sm font-bold"
                aria-label="Remove category filter"
              >
                ×
              </button>
            </span>
          )}
          {query.trim() && (
            <span className="inline-flex items-center gap-1 rounded-md border border-border bg-muted px-2.5 py-1 font-medium text-foreground">
              Search: "{query}"
              <button
                onClick={() => setQuery("")}
                className="hover:text-red-500 ml-1 text-sm font-bold"
                aria-label="Clear search query"
              >
                ×
              </button>
            </span>
          )}
          <button
            onClick={clearAllFilters}
            className="text-xs font-semibold text-secondary hover:underline ml-2"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Products Grid or Helpful Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center max-w-lg mx-auto my-8">
          <div className="w-12 h-12 rounded-full bg-stone-100 mx-auto flex items-center justify-center text-secondary mb-4 text-xl">
            🛋️
          </div>
          <h3 className="font-display text-lg font-bold text-foreground mb-1">
            No matching furniture found
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mb-6 leading-relaxed">
            We couldn't find any items matching your search. Try searching for general terms like
            "sofa", "bed", "teak", or clear your active filters.
          </p>
          <button
            onClick={clearAllFilters}
            className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-stone-800 transition-colors shadow-xs"
          >
            View All {products.length} Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
          {filtered.map((p: Product) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
