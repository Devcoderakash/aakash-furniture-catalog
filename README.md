# Aakash Furniture Catalog & Management System

> Handcrafted furniture showroom catalog and cloud-backed administration portal for **Aakash Furniture** (Kolar Road, Bhopal, MP — Est. 2018).

---

## 1. Project Overview

Aakash Furniture is an artisanal furniture manufacturer and retail showroom based in Bhopal, Madhya Pradesh, specializing in solid wood (Sheesham and Teak) living room sofa sets, king/queen beds, dining suites, modular wardrobes, and custom made-to-measure woodwork.

This monorepo provides:
- **Public Customer Showroom Catalog (`apps/catalog`)**: A fast, responsive, and mobile-optimized digital showroom where customers can discover furniture collections, filter by room category, examine detailed dimensions and finish options, and start direct one-click WhatsApp inquiries.
- **Admin Management Portal (`apps/admin`)**: A secure dashboard for showroom management to add new models, edit specifications, view recent additions, and upload product photos directly into structured Google Drive folders.
- **Backend API Service (`apps/backend`)**: An Express.js microservice connected to MongoDB and the Google Drive v3 API, handling media uploads, category indexing, and JWT authentication.
- **Shared UI & Offline Fallbacks (`shared/ui`)**: A unified Tailwind CSS design system with local dataset fallbacks ensuring the catalog remains 100% operational even when the backend is offline.

---

## 2. Technology Stack

| Layer | Technologies |
|---|---|
| **Runtime & Package Manager** | [Bun](https://bun.sh) (v1.2+) with Bun Workspaces |
| **Catalog Application** | React 19, [TanStack Router](https://tanstack.com/router), Tailwind CSS v4, Lucide Icons |
| **Admin Portal** | React 19, TanStack Router, [Recharts](https://recharts.org), Radix UI primitives, Lucide Icons |
| **API Backend** | Node.js / Express 4, Mongoose (MongoDB), Multer, Helmet, Cookie-Parser, JWT |
| **Cloud Storage** | [Google Drive API v3](https://developers.google.com/drive) (via `googleapis`) |
| **Typography & Styling** | Playfair Display (editorial serif) & Inter (sans-serif), warm organic furniture palette |

---

## 3. Project Structure

```text
aakash-furniture-catalog/
├── apps/
│   ├── catalog/              # Public customer catalog application (Port 5174)
│   │   ├── index.html        # HTML shell with Google Fonts
│   │   ├── src/
│   │   │   ├── routes/       # TanStack Router file-based routes
│   │   │   │   ├── __root.tsx       # Root layout, Navbar, Footer, 404/Error
│   │   │   │   ├── index.tsx        # Homepage (Hero, Pillars, Categories, Arrivals)
│   │   │   │   ├── products.tsx     # Filterable catalog with search & category pills
│   │   │   │   └── products.$id.tsx # Product detail view with gallery & inquiry CTAs
│   │   │   └── index.css     # Design tokens and Tailwind CSS imports
│   │   └── vite.config.ts    # Vite bundler configuration
│   │
│   ├── admin/                # Owner management dashboard (Port 5173)
│   │   ├── src/
│   │   │   ├── routes/
│   │   │   │   ├── __root.tsx           # Admin layout shell & error boundaries
│   │   │   │   ├── admin.tsx            # Protected sidebar layout with auth guards
│   │   │   │   ├── admin.index.tsx      # Metrics overview, trends chart & recent items
│   │   │   │   ├── admin.products.tsx   # Product inventory table, Drive image upload modal
│   │   │   │   ├── admin.categories.tsx # Category manager with live preview
│   │   │   │   └── admin.login.tsx      # Admin authentication portal with AF brand seal
│   │   │   └── index.css
│   │   └── vite.config.ts
│   │
│   └── backend/              # Express API Server (Port 5001)
│       └── src/
│           ├── models/       # Mongoose schemas (Product, Category, AdminUser)
│           ├── routes/       # Express route controllers (/auth, /products, /categories)
│           ├── services/     # Google Drive v3 integration (folder trees & direct upload)
│           ├── middlewares/  # Cookie-based JWT auth validation
│           ├── utils/        # MongoDB connection manager
│           └── server.ts     # Express application bootstrap
│
├── shared/
│   └── ui/                   # Shared UI kit, server functions, and seed data
│       ├── components/       # Shared React components (Navbar, Footer, ProductCard, etc.)
│       ├── components/ui/    # Radix UI primitives (AlertDialog, Button, Dialog, etc.)
│       ├── data/             # Curated seed catalog (18 furniture models, 8 categories)
│       ├── server-fns/       # Unified API client functions with defensive offline fallbacks
│       └── styles.css        # Shared base styles and CSS variables
│
├── .env.example              # Environment variables template
├── bunfig.toml               # Bun workspace configuration
├── package.json              # Monorepo root scripts & dev dependencies
└── README.md                 # Project documentation
```

---

## 4. Key Features

### Customer Catalog (`apps/catalog`)
- **Authentic Brand Presentation**: Editorial typography (Playfair Display headers), warm wood-toned palette (`#1c1917`, `#b47b48`), and authentic showroom details (Kolar Road, Bhopal, established 2018).
- **Interactive Multi-Filter Catalog**: Live search query with immediate matching against product titles and codes, horizontal category slider with active counts, and empty-state recovery.
- **Product Detail Showroom**: High-resolution image gallery with thumbnail switcher, specification chips (dimensions, wood finish, warranties), and instant dual action CTAs (WhatsApp chat pre-filled with product title + direct phone calling).
- **Zero-Friction Offline Resilience**: If the MongoDB or Express backend is temporarily unreachable, the frontend automatically falls back to the curated local seed catalog with 18 high-resolution models.

### Owner Administration Portal (`apps/admin`)
- **Comprehensive Dashboard**: Real-time counts for active models, catalog groupings, Drive images, and monthly addition velocity chart built with Recharts.
- **Inventory & Media Management**: Searchable product inventory table with direct Google Drive photo uploads, multi-file dropzone, "COVER" badge selector, and safe confirmation dialogs before deletion.
- **Category Hierarchy Control**: Create and modify catalog groupings with live cover image preview and automatic Drive directory organization.
- **Secure Access Control**: Cookie-based JWT session security with styled authentication portal and catalog backlinking.

---

## 5. Prerequisites & Installation

### Prerequisites
- **[Bun](https://bun.sh)** v1.2.0 or later (or Node.js 20+ with npm/pnpm).
- **MongoDB** instance (local daemon or free MongoDB Atlas cluster).
- *(Optional)* **Google Cloud Console Project** with Drive API enabled if uploading live images to Google Drive.

### Installation

Clone the repository and install all monorepo workspace dependencies:

```bash
# Clone the repository
git clone https://github.com/Devcoderakash/aakash-furniture-catalog.git
cd aakash-furniture-catalog

# Install workspace dependencies using Bun
bun install
```

---

## 6. Environment Variables Setup

Copy `.env.example` to `.env` in the root directory:

```bash
cp .env.example .env
```

Configure your environment values:

```ini
# Server Port
PORT=5001

# MongoDB Connection String
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/aakash-furniture?retryWrites=true&w=majority

# JWT Secret for Admin Session Tokens
JWT_SECRET=your_super_secret_jwt_key_here

# Google Drive Storage Integration (Optional for local testing; default seed images will be used if omitted)
GOOGLE_DRIVE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_DRIVE_CLIENT_SECRET=your_client_secret
GOOGLE_DRIVE_REFRESH_TOKEN=your_refresh_token
GOOGLE_DRIVE_FOLDER_ID=your_parent_drive_folder_id
```

---

## 7. Development & Build Commands

All commands can be run directly from the root workspace:

| Command | Description |
|---|---|
| `bun run dev` | Runs backend, admin, and catalog concurrently |
| `bun run dev:catalog` | Starts the customer catalog at `http://localhost:5174` |
| `bun run dev:admin` | Starts the owner admin portal at `http://localhost:5173` |
| `bun run dev:backend` | Starts the Express server with live reload at `http://localhost:5001` |
| `bun run build` | Builds production bundles for both `apps/admin` and `apps/catalog` |
| `bun run lint` | Runs ESLint across all workspaces |
| `bun run format` | Formats all source files with Prettier |

---

## 8. Database Seeding & Setup

To seed the initial furniture collection and create an admin user:

```bash
# Seed initial product and category data from scripts
bun run scripts/seed.ts
```

Default showroom contact details:
- **Showroom Address**: Kolar Road, Bhopal, Madhya Pradesh — 462042
- **Direct Phone Lines**: +91 99934 94770, +91 91795 86450
- **Store Hours**: Monday – Sunday, 10:30 AM – 9:00 PM

---

## 9. Verification & Code Quality

This project adheres to strict code quality standards:
- **Zero TypeScript Errors**: Both `apps/admin` and `apps/catalog` compile with strict mode enabled (`tsc -b`).
- **Clean ESLint Report**: Zero syntax or lint errors.
- **Accessible & Responsive**: Tested across desktop (1440px), tablet (768px), and mobile (375px) viewports with high text-to-background contrast ratios and tap-friendly targets.
- **Preserved Git History**: Compliant with Lovable editor sync rules without history rewrites.

---

## 10. Known Limitations & Future Improvements

1. **Google Drive Token Refresh Handling**: Google OAuth refresh tokens generated in test mode expire after 7 days; production deployment requires a verified Google Cloud OAuth consent screen.
2. **Customer Wishlist / Shortlist**: A local-storage client-side bookmarking feature is planned to let customers save pieces before sending a consolidated WhatsApp inquiry.
3. **PWA Offline Caching**: Service worker integration for native offline showroom browsing on mobile tablets inside the physical store.

---

## License

Private and proprietary to **Aakash Furniture, Bhopal**. All rights reserved.
