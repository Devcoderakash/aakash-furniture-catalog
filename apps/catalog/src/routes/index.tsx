import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone, MapPin, CheckCircle, ExternalLink } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { BRAND } from "@/data/products";
import { CategoryCard } from "@/components/CategoryCard";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getProducts } from "@/server-fns/products";
import { getCategories } from "@/server-fns/categories";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aakash Furniture — Quality Furniture in Bhopal" },
      {
        name: "description",
        content:
          "Aakash Furniture, Kolar Road, Bhopal. Browse our catalog of sofas, beds, dining tables, wardrobes and more. Enquire on WhatsApp.",
      },
      { property: "og:title", content: "Aakash Furniture — Quality Furniture in Bhopal" },
      { property: "og:description", content: "Trusted furniture house in Bhopal since 2018." },
    ],
  }),
  loader: async () => {
    const [products, categories] = await Promise.all([getProducts(), getCategories()]);
    return { products, categories };
  },
  component: Home,
});

function Home() {
  const { products, categories } = Route.useLoaderData();
  const featured = [
    "Sofa Sets",
    "Beds",
    "Dining Tables",
    "Wardrobes",
    "Chairs",
    "Office Furniture",
  ];
  const cats = categories.filter((c: { name: string }) => featured.includes(c.name));
  const latestProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Since {BRAND.established} · Bhopal
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-primary md:text-5xl">
              {BRAND.tagline}
            </h1>
            <p className="mt-4 max-w-md text-base text-muted-foreground">
              Explore our handpicked collection of sofas, beds, dining sets and more — crafted for
              comfort and built to last.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Browse Products <ArrowRight className="h-4 w-4" />
              </Link>
              <WhatsAppButton label="Chat with us" />
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-border">
            <img
              src={heroImg}
              alt="Aakash Furniture showroom"
              width={1600}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 text-center">
            <h2 className="font-display text-2xl font-semibold text-primary md:text-3xl">
              Why Choose Us
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">The Aakash Furniture promise.</p>
          </div>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { title: "Quality Furniture", desc: "Crafted to perfection" },
              { title: "Custom Designs", desc: "Made for your space" },
              { title: "Affordable Pricing", desc: "Value for your money" },
              { title: `Trusted Since ${BRAND.established}`, desc: "Years of excellence" },
            ].map((feature, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center p-6 border border-border rounded-lg bg-background shadow-sm hover:shadow-md transition-shadow"
              >
                <CheckCircle className="h-8 w-8 text-accent mb-3" />
                <h3 className="font-display font-medium text-primary text-lg">{feature.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-primary md:text-3xl">
              Featured Categories
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">Find what you're looking for.</p>
          </div>
          <Link
            to="/products"
            className="hidden text-sm font-medium text-accent hover:underline md:inline"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {cats.map((c: any) => (
            <CategoryCard key={c.name} {...c} />
          ))}
        </div>
      </section>

      {/* Latest Products */}
      <section className="bg-background py-16 border-t border-border">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-primary md:text-3xl">
                Latest Arrivals
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">Fresh additions to our catalog.</p>
            </div>
            <Link
              to="/products"
              className="hidden text-sm font-medium text-accent hover:underline md:inline"
            >
              View all products →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {latestProducts.map((p: any) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="bg-secondary/40 py-12">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-primary">Visit Our Showroom</h3>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {BRAND.address}
            </p>
            <a
              href="https://maps.google.com/?q=Aakash+Furniture+Bhopal"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              Get Directions <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-primary">Call Us</h3>
            <div className="mt-2 space-y-1.5 text-sm">
              {BRAND.phones.map((p) => (
                <a
                  key={p}
                  href={`tel:${p}`}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <Phone className="h-4 w-4" /> {p}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-primary">Quick Enquiry</h3>
            <p className="mt-2 text-sm text-muted-foreground">Reach us instantly on WhatsApp.</p>
            <WhatsAppButton className="mt-3" />
          </div>
        </div>
      </section>
    </div>
  );
}
