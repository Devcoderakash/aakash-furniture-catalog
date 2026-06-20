import { api } from "@/lib/api";

export async function loginAdmin({ data }: { data: any }) {
  const res = await api.post("/auth/login", data);
  return res.data;
}

export async function logoutAdmin() {
  const res = await api.post("/auth/logout");
  return res.data;
}

export async function checkAuth() {
  const res = await api.get("/auth/me");
  return res.data;
}
