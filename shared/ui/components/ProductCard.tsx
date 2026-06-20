import { Link } from "@tanstack/react-router";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$id"
      params={{ id: String(product.id) }}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md"
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={product.thumbnailImage || product.images[0]}
          alt={product.productName}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{product.category}</p>
        <h3 className="font-display text-base font-semibold text-foreground">
          {product.productName}
        </h3>
        <p className="text-xs text-muted-foreground">Code: {product.productCode}</p>
        <span className="mt-3 inline-flex w-fit items-center rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-opacity group-hover:opacity-90">
          View Details →
        </span>
      </div>
    </Link>
  );
}
