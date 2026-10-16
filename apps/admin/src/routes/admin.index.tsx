import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Package,
  Grid,
  ImageIcon,
  Phone,
  PlusCircle,
  FolderPlus,
  Upload,
  MessageCircle,
  BarChart3,
} from "lucide-react";
import { getProducts } from "@/server-fns/products";
import { getCategories } from "@/server-fns/categories";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export const Route = createFileRoute("/admin/")({
  loader: async () => {
    const [products, categories] = await Promise.all([getProducts(), getCategories()]);
    return { products, categories };
  },
  component: DashboardOverview,
});

function DashboardOverview() {
  const { products, categories } = Route.useLoaderData();

  // Calculate total images
  const totalImages = products.reduce(
    (sum: number, p: { images: string[] }) => sum + (p.images?.length || 0),
    0,
  );

  // Build chart data: products added per day (last 30 days)
  const chartData = buildChartData(products);

  // Recent products
  const recentProducts = products.slice(0, 4);

  // Products added this month
  const now = new Date();
  const thisMonth = products.filter((p) => {
    if (!p.createdAt) return false;
    const d = new Date(p.createdAt);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1
          className="text-2xl lg:text-3xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">Welcome back, Rakesh Lodhi 👋</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Products"
          value={products.length}
          trend={`${thisMonth.length} added this month`}
          iconClass="stat-icon-amber"
          icon={<Package className="w-5 h-5" />}
        />
        <StatCard
          label="Total Categories"
          value={categories.length}
          trend={`${categories.length} live categories`}
          iconClass="stat-icon-blue"
          icon={<Grid className="w-5 h-5" />}
        />
        <StatCard
          label="Catalog Images"
          value={totalImages}
          trend={`${totalImages} media assets`}
          iconClass="stat-icon-green"
          icon={<ImageIcon className="w-5 h-5" />}
        />
        <StatCard
          label="Customer Inquiries"
          value={0}
          trend="WhatsApp direct"
          iconClass="stat-icon-orange"
          icon={<Phone className="w-5 h-5" />}
        />
      </div>

      {/* Chart + Recent Products */}
      <div className="grid lg:grid-cols-5 gap-6 mb-8">
        {/* Products Overview Chart */}
        <div className="lg:col-span-3 bg-card rounded-xl border border-border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2
              className="text-lg font-semibold text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Products Overview
            </h2>
            <span className="text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-md font-medium">
              This Month
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  tickLine={false}
                  axisLine={{ stroke: "#e2e8f0" }}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "#1e293b",
                    border: "none",
                    borderRadius: "8px",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#c19a6b"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#c19a6b", strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 6, fill: "#c19a6b", stroke: "#fff", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Products */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2
              className="text-lg font-semibold text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Recent Products
            </h2>
            <Link
              to="/admin/products"
              className="text-xs font-semibold text-secondary hover:text-amber-800 bg-secondary/10 px-3 py-1.5 rounded-lg transition-colors"
            >
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {recentProducts.map((p) => {
              const thumb = p.thumbnailImage || (p.images?.length ? p.images[0] : "");
              const createdDate = p.createdAt
                ? new Date(p.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "Catalog";
              return (
                <div key={p.id} className="flex items-center gap-3">
                  {thumb ? (
                    <img
                      src={thumb}
                      alt=""
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0 border border-border/80"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground flex-shrink-0 border border-border/80">
                      No Img
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {p.productName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {p.productCode} · {createdDate}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/50 px-2 py-0.5 rounded-md flex-shrink-0">
                    Catalog Active
                  </span>
                </div>
              );
            })}
            {recentProducts.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-8">
                No products yet. Add your first product!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-4">
        <h2
          className="text-lg font-semibold text-foreground mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Management Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <Link to="/admin/products" className="quick-action-card">
            <div className="stat-icon stat-icon-amber flex-shrink-0">
              <PlusCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Add Product</p>
              <p className="text-xs text-muted-foreground mt-0.5">New catalog piece</p>
            </div>
          </Link>

          <Link to="/admin/categories" className="quick-action-card">
            <div className="stat-icon stat-icon-blue flex-shrink-0">
              <FolderPlus className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Add Category</p>
              <p className="text-xs text-muted-foreground mt-0.5">Create room category</p>
            </div>
          </Link>

          <Link to="/admin/products" className="quick-action-card">
            <div className="stat-icon stat-icon-green flex-shrink-0">
              <Upload className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Upload Media</p>
              <p className="text-xs text-muted-foreground mt-0.5">Drive image sync</p>
            </div>
          </Link>

          <div className="quick-action-card opacity-60 cursor-not-allowed">
            <div className="stat-icon stat-icon-orange flex-shrink-0">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">WhatsApp CRM</p>
              <p className="text-xs text-muted-foreground mt-0.5">Direct client chats</p>
            </div>
          </div>

          <div className="quick-action-card opacity-60 cursor-not-allowed">
            <div className="stat-icon stat-icon-amber flex-shrink-0">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Analytics</p>
              <p className="text-xs text-muted-foreground mt-0.5">Inquiry statistics</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──── Stat Card Component ──── */
function StatCard({
  label,
  value,
  trend,
  iconClass,
  icon,
}: {
  label: string;
  value: number;
  trend: string;
  iconClass: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-card rounded-xl border border-border p-5 shadow-xs">
      <div className="flex items-start gap-3.5">
        <div className={`stat-icon ${iconClass}`}>{icon}</div>
        <div>
          <p className="text-xs text-muted-foreground font-medium">{label}</p>
          <p className="text-2xl font-bold text-foreground mt-0.5">{value}</p>
          <p className="text-[11px] text-muted-foreground/90 font-medium mt-1">{trend}</p>
        </div>
      </div>
    </div>
  );
}

/* ──── Chart Data Builder ──── */
function buildChartData(products: { createdAt?: string }[]) {
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

  // Initialize all days
  const dayMap: Record<string, number> = {};
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(now.getFullYear(), now.getMonth(), d);
    const key = `${date.getDate()} ${date.toLocaleDateString("en-US", { month: "short" })}`;
    dayMap[key] = 0;
  }

  // Count products per day
  for (const p of products) {
    if (!p.createdAt) continue;
    const d = new Date(p.createdAt);
    if (d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()) {
      const key = `${d.getDate()} ${d.toLocaleDateString("en-US", { month: "short" })}`;
      if (dayMap[key] !== undefined) {
        dayMap[key]++;
      }
    }
  }

  // Convert to cumulative array (show ~6 evenly spaced points)
  const entries = Object.entries(dayMap);
  const step = Math.max(1, Math.floor(entries.length / 6));
  let cumulative = 0;

  return entries
    .filter((_, i) => i % step === 0 || i === entries.length - 1)
    .map(([label, count]) => {
      cumulative += count;
      return { label, count: cumulative };
    });
}
