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
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <h3 className="absolute bottom-3 left-4 font-display text-lg font-semibold text-white">
        {name}
      </h3>
    </Link>
  );
}
