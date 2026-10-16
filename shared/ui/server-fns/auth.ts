import { api } from "@/lib/api";

export async function loginAdmin({ data }: { data: { email?: string; password?: string } }) {
  const res = await api.post("/auth/login", data);
  return res.data;
}

export async function logoutAdmin() {
  const res = await api.post("/auth/logout");
  return res.data;
}

export async function checkAuth(): Promise<{
  isAuthenticated: boolean;
  user?: { email?: string; role?: string } | null;
}> {
  try {
    const res = await api.get("/auth/me");
    return res.data;
  } catch {
    return { isAuthenticated: false };
  }
}
