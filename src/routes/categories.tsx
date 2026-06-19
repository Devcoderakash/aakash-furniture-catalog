import { createFileRoute } from "@tanstack/react-router";
import { CATEGORIES } from "@/data/products";
import { CategoryCard } from "@/components/CategoryCard";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Categories — Aakash Furniture" },
      { name: "description", content: "Browse furniture by category — sofa sets, beds, dining tables, wardrobes, chairs, TV units, office furniture and mattresses." },
      { property: "og:title", content: "Categories — Aakash Furniture" },
      { property: "og:description", content: "Browse furniture by category." },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-primary md:text-4xl">Shop by Category</h1>
        <p className="mt-1 text-sm text-muted-foreground">Tap a category to view its products.</p>
      </header>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((c) => (
          <CategoryCard key={c.name} {...c} />
        ))}
      </div>
    </div>
  );
}
