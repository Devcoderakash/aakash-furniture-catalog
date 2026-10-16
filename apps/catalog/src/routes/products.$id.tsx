import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getProductById } from "@/server-fns/products";

export const Route = createFileRoute("/products/$id")({
  loader: async ({ params }) => {
    const product = await getProductById({ data: params.id });
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          {
            title: `${loaderData.product.productName} (${loaderData.product.productCode}) — Aakash Furniture`,
          },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: `${loaderData.product.productName} — Aakash Furniture` },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:image", content: loaderData.product.images[0] },
        ]
      : [],
  }),
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-secondary text-2xl mx-auto mb-4">
        🛋️
      </div>
      <h1 className="font-display text-2xl font-bold text-foreground">Product Not Found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        The furniture item you are looking for may have been updated or moved.
      </p>
      <Link
        to="/products"
        className="mt-6 inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-stone-800 transition-colors"
      >
        ← Return to Catalog
      </Link>
    </div>
  ),
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const [activeImg, setActiveImg] = useState(0);

  const images = product.images && product.images.length > 0 ? product.images : [];
  const currentImage = images[activeImg] || product.thumbnailImage || "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      {/* Breadcrumb Navigation & Back Link */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <nav className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-foreground transition-colors">
            Catalog
          </Link>
          <span>/</span>
          <Link
            to="/products"
            search={{ category: product.category }}
            className="hover:text-foreground transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium truncate max-w-[200px]">
            {product.productName}
          </span>
        </nav>
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Catalog</span>
        </Link>
      </div>

      <div className="grid gap-10 md:grid-cols-2 items-start">
        {/* Left: Gallery */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-stone-100/50 shadow-sm">
            {currentImage ? (
              <img
                src={currentImage}
                alt={product.productName}
                className="h-full w-full object-cover transition-all duration-300"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                No image available
              </div>
            )}
            <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-xs font-mono font-medium">
              {product.productCode}
            </div>
            {images.length > 1 && (
              <div className="absolute bottom-3 right-3 bg-stone-900/70 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[11px] font-medium">
                {activeImg + 1} / {images.length}
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-3.5 flex gap-2.5 overflow-x-auto pb-2 hide-scrollbar">
              {images.map((img: string, i: number) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  className={`flex-none h-20 w-20 overflow-hidden rounded-xl border-2 transition-all duration-150 ${
                    i === activeImg
                      ? "border-secondary ring-2 ring-secondary/20 shadow-xs"
                      : "border-border opacity-70 hover:opacity-100 hover:border-secondary/40"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Specifications & Inquiries */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center rounded-full bg-secondary/10 border border-secondary/25 px-3 py-1 text-xs font-semibold text-secondary uppercase tracking-wider">
              {product.category}
            </span>
            <span className="text-xs text-muted-foreground font-mono">
              Code: {product.productCode}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight leading-tight">
            {product.productName}
          </h1>

          <div className="mt-6 border-t border-border pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Product Overview
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
              {product.description}
            </p>
          </div>

          {/* Colorways / Finishes */}
          {product.colors && product.colors.length > 0 && (
            <div className="mt-6 border-t border-border pt-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Available Finishes & Colors
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color: string) => (
                  <span
                    key={color}
                    className="inline-flex items-center rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-2xs"
                  >
                    ✦ {color}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Store Assurance Pillars */}
          <div className="mt-6 border-t border-border pt-6 grid grid-cols-2 gap-3 text-xs text-muted-foreground">
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-stone-50 border border-border/70">
              <span className="text-secondary font-bold">✓</span>
              <div>
                <p className="font-semibold text-foreground">Custom Dimensions</p>
                <p className="text-[11px] mt-0.5">Crafted to your room layout</p>
              </div>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-stone-50 border border-border/70">
              <span className="text-secondary font-bold">✓</span>
              <div>
                <p className="font-semibold text-foreground">Bhopal Delivery</p>
                <p className="text-[11px] mt-0.5">Doorstep delivery & assembly</p>
              </div>
            </div>
          </div>

          {/* Direct CTA Area */}
          <div className="mt-8 pt-6 border-t border-border space-y-3">
            <WhatsAppButton
              productCode={product.productCode}
              productName={product.productName}
              size="lg"
              className="w-full text-center"
              label={`Enquire Availability for ${product.productCode}`}
            />
            <p className="text-xs text-center text-muted-foreground leading-relaxed">
              We respond promptly on WhatsApp with transparent pricing, fabric samples, and delivery
              timelines.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
