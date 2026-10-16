import { api } from "@/lib/api";
import { PRODUCTS, type Product } from "@/data/products";

export async function getProducts(options?: {
  category?: string;
  search?: string;
  limit?: number;
  skip?: number;
}): Promise<Product[]> {
  try {
    const { data } = await api.get("/products", { params: options });
    if (Array.isArray(data) && data.length > 0) return data;
  } catch (err) {
    console.warn("Backend API unavailable, using local catalog data:", err);
  }

  let res = [...PRODUCTS];
  if (options?.category) {
    res = res.filter((p) => p.category === options.category);
  }
  if (options?.search) {
    const q = options.search.toLowerCase();
    res = res.filter(
      (p) =>
        p.productName.toLowerCase().includes(q) ||
        p.productCode.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }
  return res;
}

export async function getProductById({ data }: { data: string }): Promise<Product | undefined> {
  try {
    const { data: res } = await api.get(`/products/${data}`);
    if (res) return res;
  } catch (err) {
    console.warn("Backend API unavailable for product detail, using local catalog:", err);
  }
  return PRODUCTS.find((p) => String(p.id) === String(data) || p.productCode === data);
}

export async function createProduct({ data }: { data: Record<string, unknown> }) {
  const res = await api.post("/products", data);
  return res.data;
}

export async function updateProduct({
  data,
}: {
  data: { id: string; updates: Record<string, unknown> };
}) {
  const res = await api.put(`/products/${data.id}`, data.updates);
  return res.data;
}

export async function deleteProduct({ data }: { data: string }) {
  const res = await api.delete(`/products/${data}`);
  return res.data;
}

export async function uploadProductImage({ data }: { data: FormData }) {
  const res = await api.post(`/products/upload-image`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function deleteProductImage({ data }: { data: string }) {
  const res = await api.delete(`/products/delete-image`, { data: { url: data } });
  return res.data;
}
