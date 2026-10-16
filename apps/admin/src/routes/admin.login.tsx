import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, ArrowLeft, AlertCircle } from "lucide-react";
import { loginAdmin } from "@/server-fns/auth";

export const Route = createFileRoute("/admin/login")({
  component: LoginPage,
});

function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await loginAdmin({ data: { email, password } });
      router.invalidate();
      router.navigate({ to: "/admin" });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Invalid credentials");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        {/* Brand Card */}
        <div className="rounded-3xl border border-border bg-card p-8 sm:p-10 shadow-sm">
          {/* Brand Seal Header */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary text-secondary flex items-center justify-center font-display font-bold text-2xl ring-4 ring-secondary/20 shadow-sm mx-auto mb-4">
              AF
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Aakash Furniture
            </h1>
            <p className="mt-1 text-xs text-muted-foreground uppercase tracking-wider font-medium">
              Owner & Administration Portal
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-3.5 text-xs text-destructive flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@aakashfurniture.com"
                className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/15"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/15"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:opacity-95 disabled:opacity-50 transition-all shadow-xs cursor-pointer"
            >
              <Lock className="w-4 h-4 text-secondary" />
              <span>{loading ? "Authenticating..." : "Sign In to Management"}</span>
            </button>
          </form>

          {/* Secure Note */}
          <div className="mt-6 pt-6 border-t border-border/80 text-center">
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Authorized showroom access only. Session tokens expire automatically for catalog
              security.
            </p>
          </div>
        </div>

        {/* Catalog Backlink */}
        <div className="mt-6 text-center">
          <a
            href="http://localhost:5174/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Catalog Showroom</span>
          </a>
        </div>
      </div>
    </div>
  );
}
