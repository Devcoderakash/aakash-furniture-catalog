import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { BRAND } from "@/data/products";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:py-4">
        {/* Brand Logo & Tagline */}
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <div className="w-9 h-9 rounded-lg bg-stone-900 text-[#d4af37] flex items-center justify-center font-display font-bold text-base shadow-sm ring-1 ring-stone-800/20 group-hover:bg-stone-800 transition-colors">
            AF
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
              {BRAND.name}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Since {BRAND.established} · Bhopal
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            activeProps={{ className: "text-primary font-semibold after:scale-x-100" }}
            inactiveProps={{
              className: "text-muted-foreground hover:text-foreground after:scale-x-0",
            }}
            className="relative py-1 text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-secondary after:transition-transform after:duration-200"
          >
            Home
          </Link>
          <Link
            to="/products"
            activeOptions={{ exact: false }}
            activeProps={{ className: "text-primary font-semibold after:scale-x-100" }}
            inactiveProps={{
              className: "text-muted-foreground hover:text-foreground after:scale-x-0",
            }}
            className="relative py-1 text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-secondary after:transition-transform after:duration-200"
          >
            Catalog
          </Link>
          <a
            href="/#categories"
            className="py-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Categories
          </a>
          <a
            href="/#contact"
            className="py-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Showroom & Contact
          </a>
        </nav>

        {/* Direct Contact CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${BRAND.phones[0]}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground hover:border-secondary hover:text-secondary transition-colors"
            title="Call showroom directly"
          >
            <Phone className="h-3.5 w-3.5 text-secondary" />
            <span>{BRAND.phones[0]}</span>
          </a>
          <a
            href={`https://wa.me/91${BRAND.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-3.5 py-1.5 text-xs font-medium text-whatsapp-foreground hover:opacity-90 shadow-sm transition-opacity"
            title="Chat on WhatsApp"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Enquire</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          aria-label="Toggle navigation menu"
          className="rounded-lg p-2 text-foreground hover:bg-muted md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav className="border-t border-border bg-background/98 px-4 py-4 md:hidden animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-primary font-semibold bg-muted" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className="rounded-md px-3 py-2.5 text-base font-medium transition-colors"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/products"
              activeProps={{ className: "text-primary font-semibold bg-muted" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className="rounded-md px-3 py-2.5 text-base font-medium transition-colors"
              onClick={() => setOpen(false)}
            >
              Browse Catalog
            </Link>
            <a
              href="/#categories"
              className="rounded-md px-3 py-2.5 text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setOpen(false)}
            >
              Featured Categories
            </a>
            <a
              href="/#contact"
              className="rounded-md px-3 py-2.5 text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setOpen(false)}
            >
              Showroom & Contact
            </a>

            <div className="mt-4 pt-4 border-t border-border flex flex-col gap-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Showroom Assistance
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={`tel:${BRAND.phones[0]}`}
                  className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-secondary"
                >
                  <Phone className="h-4 w-4 text-secondary" />
                  <span>Call {BRAND.phones[0]}</span>
                </a>
                <a
                  href={`https://wa.me/91${BRAND.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-whatsapp hover:underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Enquiry ({BRAND.whatsapp})</span>
                </a>
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
