import { Link } from "@tanstack/react-router";
import { BRAND } from "@/data/products";
import { Phone, MapPin, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-primary">{BRAND.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Trusted furniture house in Bhopal since {BRAND.established}.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">Visit Us</h4>
          <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{BRAND.address}</span>
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">Contact</h4>
          <div className="mt-2 space-y-1.5 text-sm text-muted-foreground">
            {BRAND.phones.map((p) => (
              <a key={p} href={`tel:${p}`} className="flex items-center gap-2 hover:text-primary">
                <Phone className="h-4 w-4" /> {p}
              </a>
            ))}
            <a
              href={`https://wa.me/91${BRAND.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-primary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp · {BRAND.whatsapp}
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {BRAND.name}. All rights reserved. ·{" "}
        <Link to="/products" className="hover:text-primary">
          Browse Catalog
        </Link>
      </div>
    </footer>
  );
}
