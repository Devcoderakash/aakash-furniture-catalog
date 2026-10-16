import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone, MapPin, ExternalLink } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { BRAND, type Product } from "@/data/products";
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
      <section className="relative border-b border-border bg-gradient-to-b from-stone-100/50 via-background to-background">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-secondary mb-4">
              <span>✦ Handcrafted in Bhopal Since {BRAND.established}</span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.15] text-primary sm:text-5xl lg:text-[3.25rem]">
              {BRAND.tagline}
            </h1>
            <p className="mt-5 max-w-lg text-base sm:text-lg text-muted-foreground leading-relaxed">
              Explore Bhopal's trusted collection of solid wood sofas, luxury beds, dining sets, and
              custom wardrobes — built for enduring comfort and everyday living.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-stone-800 hover:shadow"
              >
                Browse Full Catalog <ArrowRight className="h-4 w-4" />
              </Link>
              <WhatsAppButton label="Enquire on WhatsApp" size="lg" />
            </div>

            <div className="mt-8 pt-6 border-t border-border/80 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Showroom Open Everyday
              </span>
              <span>·</span>
              <span>Kolar Road, Bhopal</span>
              <span>·</span>
              <span>Custom Sizing Available</span>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border bg-muted shadow-md">
              <img
                src={heroImg}
                alt="Aakash Furniture Bhopal Showroom"
                width={1600}
                height={1024}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-102"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 sm:bottom-4 sm:left-4 rounded-xl border border-border bg-background/95 backdrop-blur-md p-3.5 shadow-lg hidden sm:flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/15 flex items-center justify-center text-secondary font-bold text-sm">
                6+
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Years in Bhopal</p>
                <p className="text-[11px] text-muted-foreground">500+ Homes Furnished</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 bg-card border-b border-border">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
              The Aakash Promise
            </p>
            <h2 className="font-display text-2xl font-bold text-primary sm:text-3xl">
              Furniture Built For Real Homes, Not Just Showrooms
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Every piece in our collection is crafted with durability, comfort, and transparent
              pricing at the forefront.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Solid Wood Craftsmanship",
                desc: "Built with seasoned Sheesham and Teak wood for lifetime structural integrity.",
                icon: "shield",
              },
              {
                title: "Custom Made-to-Measure",
                desc: "Tailored sofa dimensions, upholstery fabrics, and wood polish to suit your layout.",
                icon: "palette",
              },
              {
                title: "Direct Showroom Value",
                desc: "Fair, transparent pricing directly from the makers without middleman markups.",
                icon: "tag",
              },
              {
                title: `Trusted Since ${BRAND.established}`,
                desc: "Over 6 years of committed customer service with doorstep delivery in Bhopal.",
                icon: "award",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="flex flex-col p-6 rounded-xl border border-border bg-background/50 hover:bg-background hover:border-secondary/40 hover:shadow-xs transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center text-secondary mb-4 font-semibold text-sm">
                  {i + 1}
                </div>
                <h3 className="font-display font-bold text-foreground text-base sm:text-lg mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section id="categories" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
              Browse By Room
            </p>
            <h2 className="font-display text-2xl font-bold text-primary sm:text-3xl">
              Featured Categories
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Select a category to view models, dimensions, and color options.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-amber-700 transition-colors"
          >
            Explore all {categories.length} categories →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 sm:gap-6">
          {cats.map((c: { name: string; image: string }) => (
            <CategoryCard key={c.name} {...c} />
          ))}
        </div>
      </section>

      {/* Latest Products */}
      <section className="bg-stone-50/50 py-16 sm:py-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
                Fresh In Catalog
              </p>
              <h2 className="font-display text-2xl font-bold text-primary sm:text-3xl">
                Latest Showroom Arrivals
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Recently added designs. Tap any item for full specs and instant WhatsApp inquiry.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-amber-700 transition-colors"
            >
              View all products ({products.length}) →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
            {latestProducts.map((p: Product) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Showroom Invitation */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-border bg-stone-900 text-stone-100 py-16"
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 md:grid-cols-3 items-start">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Showroom Visit
              </span>
              <h3 className="font-display text-2xl font-bold text-white">Visit In Person</h3>
              <p className="flex items-start gap-2.5 text-sm text-stone-300 leading-relaxed">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{BRAND.address}</span>
              </p>
              <a
                href="https://maps.google.com/?q=Aakash+Furniture+Bhopal"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
              >
                Open in Google Maps <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Call Assistance
              </span>
              <h3 className="font-display text-2xl font-bold text-white">Speak With Us</h3>
              <p className="text-sm text-stone-300">
                Need advice on room dimensions or fabric choices? Call our showroom directly:
              </p>
              <div className="space-y-2 pt-1 text-sm">
                {BRAND.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p}`}
                    className="flex items-center gap-2 font-medium text-stone-200 hover:text-white transition-colors"
                  >
                    <Phone className="h-4 w-4 text-amber-400" /> +91 {p}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-2xl bg-stone-800/80 p-6 border border-stone-700/60">
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Instant Chat
              </span>
              <h3 className="font-display text-xl font-bold text-white">Instant WhatsApp Query</h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                Send us a photo or mention the product code. We reply with pricing, available
                colors, and delivery timeline.
              </p>
              <div className="pt-2">
                <WhatsAppButton label="Chat With Owner" size="md" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
