import { api } from "@/lib/api";
import { CATEGORIES } from "@/data/products";

export async function getCategories() {
  try {
    const { data } = await api.get("/categories");
    if (Array.isArray(data) && data.length > 0) return data;
  } catch (err) {
    console.warn("Backend API unavailable, using local category data:", err);
  }
  return CATEGORIES;
}

export async function createCategory({ data }: { data: Record<string, unknown> }) {
  const res = await api.post("/categories", data);
  return res.data;
}

export async function updateCategory({
  data,
}: {
  data: { id: string; updates: Record<string, unknown> };
}) {
  const res = await api.put(`/categories/${data.id}`, data.updates);
  return res.data;
}

export async function deleteCategory({ data }: { data: string }) {
  const res = await api.delete(`/categories/${data}`);
  return res.data;
}
