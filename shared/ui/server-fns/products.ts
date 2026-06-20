import { api } from "@/lib/api";

export async function getProducts(options?: { category?: string; search?: string; limit?: number; skip?: number }) {
  const { data } = await api.get("/products", { params: options });
  return data;
}

export async function getProductById({ data }: { data: string }) {
  const { data: res } = await api.get(`/products/${data}`);
  return res;
}

export async function createProduct({ data }: { data: any }) {
  const res = await api.post("/products", data);
  return res.data;
}

export async function updateProduct({ data }: { data: { id: string; updates: any } }) {
  const res = await api.put(`/products/${data.id}`, data.updates);
  return res.data;
}

export async function deleteProduct({ data }: { data: string }) {
  const res = await api.delete(`/products/${data}`);
  return res.data;
}

export async function uploadProductImage({ data }: { data: FormData }) {
  const res = await api.post(`/products/upload-image`, data, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return res.data;
}

export async function deleteProductImage({ data }: { data: string }) {
  const res = await api.delete(`/products/delete-image`, { data: { url: data } });
  return res.data;
}
