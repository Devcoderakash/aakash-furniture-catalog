import { Link } from "@tanstack/react-router";
import { BRAND } from "@/data/products";
import { Phone, MapPin, MessageCircle, Clock, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-stone-800 bg-stone-950 text-stone-300">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded bg-stone-800 text-[#d4af37] flex items-center justify-center font-display font-bold text-sm ring-1 ring-stone-700/50">
                AF
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white tracking-tight">
                  {BRAND.name}
                </h3>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-400/90">
                  Since {BRAND.established} · Bhopal
                </p>
              </div>
            </div>
            <p className="text-sm text-stone-400 max-w-md leading-relaxed">
              Trusted furniture showroom in Bhopal offering handcrafted sofa sets, solid wood beds,
              dining tables, and custom wardrobes built for durability and everyday comfort.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-stone-400">
              <Clock className="h-3.5 w-3.5 text-secondary" />
              <span>Showroom Hours: 10:30 AM – 9:00 PM (All 7 Days)</span>
            </div>
          </div>

          {/* Visit Showroom */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-200 mb-3">
              Showroom Location
            </h4>
            <p className="flex items-start gap-2 text-sm text-stone-400 leading-relaxed">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <span>{BRAND.address}</span>
            </p>
            <a
              href="https://maps.google.com/?q=Aakash+Furniture+Bhopal"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-amber-400 hover:text-amber-300 transition-colors"
            >
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Direct Assistance */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-200 mb-3">
              Direct Contact
            </h4>
            <div className="space-y-2 text-sm text-stone-400">
              {BRAND.phones.map((p) => (
                <a
                  key={p}
                  href={`tel:${p}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-secondary" />
                  <span>+91 {p}</span>
                </a>
              ))}
              <a
                href={`https://wa.me/91${BRAND.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors pt-1"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp: +91 {BRAND.whatsapp}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved. Locally crafted in
            Bhopal.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/products" className="hover:text-stone-300 transition-colors">
              Browse Collection
            </Link>
            <a href="/#categories" className="hover:text-stone-300 transition-colors">
              Categories
            </a>
            <a href="/#contact" className="hover:text-stone-300 transition-colors">
              Showroom
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
