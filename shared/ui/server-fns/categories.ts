import { api } from "@/lib/api";

export async function getCategories() {
  const { data } = await api.get("/categories");
  return data;
}

export async function createCategory({ data }: { data: any }) {
  const res = await api.post("/categories", data);
  return res.data;
}

export async function updateCategory({ data }: { data: { id: string; updates: any } }) {
  const res = await api.put(`/categories/${data.id}`, data.updates);
  return res.data;
}

export async function deleteCategory({ data }: { data: string }) {
  const res = await api.delete(`/categories/${data}`);
  return res.data;
}
