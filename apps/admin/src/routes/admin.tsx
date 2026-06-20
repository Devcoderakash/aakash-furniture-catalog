import {
  createFileRoute,
  Outlet,
  redirect,
  useRouter,
  Link,
} from "@tanstack/react-router";
import {
  LogOut,
  LayoutDashboard,
  Package,
  PlusCircle,
  Grid,
  ImageIcon,
  HardDrive,
  MessageCircle,
  Phone,
  User,
  Menu,
  Bell,
  MapPin,
  X,
} from "lucide-react";
import { api } from "@/lib/api";
import { useState } from "react";

export const Route = createFileRoute("/admin")({
  beforeLoad: async ({ location }) => {
    if (location.pathname === "/admin/login") return;
    const { isAuthenticated } = await checkAuth();
    if (!isAuthenticated) {
      throw redirect({ to: "/admin/login" });
    }
  },
  component: AdminLayout,
});

const sidebarNav = [
  {
    section: "PRODUCTS",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, to: "/admin", exact: true },
      { label: "All Products", icon: Package, to: "/admin/products" },
      { label: "Add Product", icon: PlusCircle, to: "/admin/products", hash: "add" },
      { label: "Categories", icon: Grid, to: "/admin/categories" },
    ],
  },
  {
    section: "MEDIA",
    items: [
      { label: "Image Management", icon: ImageIcon, to: "/admin/products" },
      { label: "Google Drive", icon: HardDrive, href: "https://drive.google.com", external: true },
    ],
  },
  {
    section: "BUSINESS",
    items: [
      { label: "Enquiries", icon: MessageCircle, to: "/admin", disabled: true },
      { label: "WhatsApp Leads", icon: Phone, to: "/admin", disabled: true },
    ],
  },
  {
    section: "SETTINGS",
    items: [{ label: "Profile", icon: User, to: "/admin", disabled: true }],
  },
];

function AdminLayout() {
  const router = useRouter();
  const isLoginPage = router.state.location.pathname === "/admin/login";
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (isLoginPage) {
    return <Outlet />;
  }

  const handleLogout = async () => {
    await logoutAdmin();
    router.invalidate();
  };

  const currentPath = router.state.location.pathname;

  const isActive = (to: string, exact?: boolean) => {
    if (exact) return currentPath === to || currentPath === to + "/";
    return currentPath.startsWith(to);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`admin-sidebar fixed lg:static inset-y-0 left-0 z-50 w-64 flex flex-col transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 pt-6 pb-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center">
            <Package className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1
              className="text-base font-bold text-white tracking-wide"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Aakash
            </h1>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-amber-500/90 uppercase -mt-0.5">
              FURNITURE
            </p>
          </div>
          {/* Close button on mobile */}
          <button
            className="ml-auto lg:hidden text-gray-400 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto hide-scrollbar px-3 mt-2">
          {sidebarNav.map((group) => (
            <div key={group.section}>
              <p className="admin-sidebar-section">{group.section}</p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  if ((item as Record<string, unknown>).external) {
                    return (
                      <a
                        key={item.label}
                        href={(item as Record<string, unknown>).href as string}
                        target="_blank"
                        rel="noreferrer"
                        className="admin-sidebar-link"
                        onClick={() => setSidebarOpen(false)}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                      </a>
                    );
                  }

                  if ((item as Record<string, unknown>).disabled) {
                    return (
                      <span
                        key={item.label}
                        className="admin-sidebar-link opacity-40 cursor-not-allowed"
                      >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                        <span className="ml-auto text-[9px] bg-white/10 px-1.5 py-0.5 rounded text-gray-400">
                          Soon
                        </span>
                      </span>
                    );
                  }

                  const active = isActive(
                    item.to,
                    (item as Record<string, unknown>).exact as boolean || false,
                  );
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      className={`admin-sidebar-link ${active ? "active" : ""}`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Logout in settings */}
          <div className="mt-1 px-0">
            <button
              onClick={handleLogout}
              className="admin-sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </nav>

        {/* Bottom card */}
        <div className="mx-3 mb-4 rounded-lg bg-white/5 p-4">
          <p
            className="text-sm font-semibold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Aakash Furniture
          </p>
          <p className="text-[11px] text-gray-500">Since 2018</p>
          <div className="flex items-center gap-1.5 mt-2 text-[11px] text-gray-500">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            Bhopal, Madhya Pradesh
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 border-b border-border bg-white flex items-center justify-between px-4 lg:px-8 flex-shrink-0">
          <button
            className="lg:hidden p-2 rounded-md hover:bg-muted"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="lg:hidden" /> {/* Spacer on mobile */}
          <div className="flex items-center gap-4 ml-auto">
            {/* Notification bell */}
            <button className="relative p-2 rounded-full hover:bg-muted transition-colors">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* User */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white text-sm font-bold">
                RL
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-foreground leading-none">Rakesh Lodhi</p>
                <p className="text-xs text-muted-foreground mt-0.5">Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 lg:p-8">
            <Outlet />
          </div>

          {/* Footer */}
          <div className="admin-footer">
            <span>© 2018–2024 Aakash Furniture. All rights reserved.</span>
            <span>Shop No. 2 & 3, Near SBI Bank, Kolar Road, Bhopal, Madhya Pradesh</span>
          </div>
        </main>
      </div>
    </div>
  );
}
