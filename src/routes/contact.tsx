import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Clock } from "lucide-react";
import { BRAND } from "@/data/products";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Aakash Furniture, Bhopal" },
      { name: "description", content: "Visit Aakash Furniture at Shop No. 2 & 3, Near SBI Bank, Kolar Road, Bhopal. Call 9111092001 or chat on WhatsApp 7869461895." },
      { property: "og:title", content: "Contact — Aakash Furniture, Bhopal" },
      { property: "og:description", content: "Visit our showroom on Kolar Road, Bhopal. Call or WhatsApp us anytime." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const mapQuery = encodeURIComponent("Aakash Furniture, Kolar Road, Bhopal");
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-10 max-w-2xl">
        <h1 className="font-display text-3xl font-semibold text-primary md:text-4xl">Get in Touch</h1>
        <p className="mt-2 text-muted-foreground">
          Visit our Kolar Road showroom or reach us directly on WhatsApp — we're happy to help.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-lg border border-border p-6">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-secondary">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <h2 className="font-display text-lg font-semibold text-primary">Address</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{BRAND.address}</p>
          </div>

          <div className="rounded-lg border border-border p-6">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-secondary">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <h2 className="font-display text-lg font-semibold text-primary">Phone</h2>
            </div>
            <div className="mt-3 space-y-2">
              {BRAND.phones.map((p) => (
                <a key={p} href={`tel:${p}`} className="block text-sm font-medium text-foreground hover:text-accent">
                  {p}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border p-6">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-secondary">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <h2 className="font-display text-lg font-semibold text-primary">WhatsApp</h2>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Fastest way to reach us — share your requirements and we'll respond shortly.</p>
            <WhatsAppButton className="mt-4 w-full" size="lg" />
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-border">
          <iframe
            title="Aakash Furniture Location"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            className="h-full min-h-[400px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
