import { Link } from "@tanstack/react-router";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const imageSrc = product.thumbnailImage || (product.images && product.images[0]) || "";
  const colorCount = product.colors?.length || 0;

  return (
    <Link
      to="/products/$id"
      params={{ id: String(product.id) }}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm hover:border-secondary/50 hover:shadow-md transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={product.productName}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
            No image
          </div>
        )}
        <div className="absolute top-2.5 right-2.5 bg-background/90 backdrop-blur-sm border border-border/80 px-2 py-0.5 rounded text-[11px] font-mono font-medium text-muted-foreground shadow-xs">
          {product.productCode}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
            {product.category}
          </p>
          <h3 className="font-display text-base font-bold text-foreground mt-1 group-hover:text-secondary transition-colors line-clamp-1">
            {product.productName}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
          {colorCount > 0 ? (
            <span className="text-[11px] text-muted-foreground font-medium">
              {colorCount} {colorCount === 1 ? "finish" : "finishes"}
            </span>
          ) : (
            <span className="text-[11px] text-muted-foreground font-medium">Customizable</span>
          )}
          <span className="font-semibold text-secondary group-hover:translate-x-0.5 transition-transform">
            Enquire →
          </span>
        </div>
      </div>
    </Link>
  );
}
