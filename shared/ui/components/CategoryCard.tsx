import { Link } from "@tanstack/react-router";

export function CategoryCard({ name, image }: { name: string; image: string }) {
  return (
    <Link
      to="/products"
      search={{ category: name }}
      className="group relative block overflow-hidden rounded-xl border border-border bg-card shadow-sm hover:border-secondary/60 hover:shadow-md transition-all duration-300"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-transparent transition-opacity duration-300" />
      <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between gap-2">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-amber-300/90 block mb-0.5">
            Category
          </span>
          <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight leading-tight">
            {name}
          </h3>
        </div>
        <span className="inline-flex items-center text-xs font-semibold text-white/90 bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full transition-all duration-200 group-hover:bg-secondary group-hover:text-white shrink-0">
          Browse →
        </span>
      </div>
    </Link>
  );
}
