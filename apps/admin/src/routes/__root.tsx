import { QueryClient } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter } from "@tanstack/react-router";
import "../index.css";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div className="max-w-md w-full text-center bg-card p-8 sm:p-10 rounded-3xl border border-border shadow-sm">
        <div className="w-12 h-12 rounded-xl bg-primary text-secondary flex items-center justify-center font-display font-bold text-xl ring-4 ring-secondary/20 shadow-xs mx-auto mb-4">
          AF
        </div>
        <span className="text-xs uppercase tracking-widest font-semibold text-secondary">
          Error 404
        </span>
        <h1 className="font-display text-3xl font-bold text-foreground mt-1">
          Admin Page Not Found
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          The administration route or panel view you requested could not be located in the current
          router configuration.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <Link
            to="/admin"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-all shadow-xs"
          >
            Dashboard Home
          </Link>
          <a
            href="http://localhost:5174/"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground hover:bg-muted transition-all"
          >
            Public Catalog
          </a>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div className="max-w-md w-full text-center bg-card p-8 sm:p-10 rounded-3xl border border-border shadow-sm">
        <div className="w-12 h-12 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-display font-bold text-xl ring-4 ring-red-50 shadow-xs mx-auto mb-4">
          !
        </div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Administrative View Error
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          A runtime condition prevented this panel from rendering cleanly. You can reload or return
          to the overview.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-all shadow-xs cursor-pointer"
          >
            Reload Panel
          </button>
          <a
            href="/admin"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground hover:bg-muted transition-all"
          >
            Dashboard Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
