import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => String(p.id) === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.productName} (${loaderData.product.productCode}) — Aakash Furniture` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: `${loaderData.product.productName} — Aakash Furniture` },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:image", content: loaderData.product.images[0] },
        ]
      : [],
  }),
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="font-display text-2xl font-semibold">Product not found</h1>
      <Link to="/products" className="mt-4 inline-block text-accent hover:underline">← Back to products</Link>
    </div>
  ),
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link to="/products" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to products
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-lg border border-border bg-muted">
            <img
              src={product.images[activeImg]}
              alt={product.productName}
              className="h-full w-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {product.images.map((img: string, i: number) => (
                <button
                  key={img}
                  onClick={() => setActiveImg(i)}
                  className={`h-20 w-20 overflow-hidden rounded-md border-2 ${i === activeImg ? "border-accent" : "border-border"}`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{product.category}</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-primary md:text-4xl">{product.productName}</h1>
          <p className="mt-2 text-sm text-muted-foreground">Product Code: <span className="font-medium text-foreground">{product.productCode}</span></p>

          <div className="mt-6 border-t border-border pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Description</h2>
            <p className="mt-2 leading-relaxed text-foreground">{product.description}</p>
          </div>

          <div className="mt-8">
            <WhatsAppButton
              productCode={product.productCode}
              productName={product.productName}
              size="lg"
              className="w-full md:w-auto"
            />
            <p className="mt-3 text-xs text-muted-foreground">
              We'll respond on WhatsApp with availability, pricing and delivery details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
