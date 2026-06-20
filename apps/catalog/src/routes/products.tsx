import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { ProductCard } from "@/components/ProductCard";
import { SearchBar } from "@/components/SearchBar";
import { getProducts } from "@/server-fns/products";
import { getCategories } from "@/server-fns/categories";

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
    return products.filter((p: { category: string; productName: string; productCode: string }) => {
      if (category && p.category !== category) return false;
      if (
        q &&
        !(p.productName.toLowerCase().includes(q) || p.productCode.toLowerCase().includes(q))
      )
        return false;
      return true;
    });
  }, [query, category, products]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-primary md:text-4xl">
          Our Products
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {filtered.length} item{filtered.length !== 1 && "s"} in catalog
        </p>
      </header>

      <div className="mb-6 grid gap-3 md:grid-cols-[1fr_auto]">
        <SearchBar value={query} onChange={setQuery} />
        <select
          value={category ?? ""}
          onChange={(e) => navigate({ search: e.target.value ? { category: e.target.value } : {} })}
          className="rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
        >
          <option value="">All Categories</option>
          {categories.map((c: { name: string }) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-16 text-center">
          <p className="text-muted-foreground">No products match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p: any) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
