import { Link } from "@tanstack/react-router";

export function CategoryCard({ name, image }: { name: string; image: string }) {
  return (
    <Link
      to="/products"
      search={{ category: name }}
      className="group relative block overflow-hidden rounded-lg border border-border bg-card"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity group-hover:opacity-90" />
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
        <h3 className="font-display text-xl font-semibold text-white">{name}</h3>
        <span className="translate-y-2 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          Explore →
        </span>
      </div>
    </Link>
  );
}
