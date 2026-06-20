import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import {
  getProducts,
  createProduct,
  deleteProduct,
  updateProduct,
  uploadProductImage,
  deleteProductImage,
} from "@/server-fns/products";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/products")({
  loader: () => getProducts(),
  component: AdminProducts,
});

function AdminProducts() {
  const products = Route.useLoaderData();
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const [formData, setFormData] = useState({
    productName: "",
    productCode: "",
    category: "",
    description: "",
    colors: "",
    uploadedImages: [] as string[],
  });

  const resetForm = () => {
    setFormData({
      productName: "",
      productCode: "",
      category: "",
      description: "",
      colors: "",
      uploadedImages: [],
    });
    setEditId(null);
    setIsAdding(false);
  };

  const handleEditClick = (p: {
    id: string;
    productName: string;
    productCode: string;
    category: string;
    description: string;
    images: string[];
    colors: string[];
  }) => {
    setFormData({
      productName: p.productName,
      productCode: p.productCode,
      category: p.category,
      description: p.description,
      colors: p.colors.join(", "),
      uploadedImages: [...p.images],
    });
    setEditId(p.id);
    setIsAdding(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!formData.category) {
      alert("Please enter a category before uploading images so they can be filed correctly.");
      return;
    }

    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    try {
      const newUrls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // Use standard JS FormData for multipart uploads
        const payload = new FormData();
        payload.append("file", file);
        payload.append("categoryName", formData.category);

        const res = await uploadProductImage({ data: payload });
        if (res?.url) {
          newUrls.push(res.url);
        }
      }
      setFormData((prev) => ({
        ...prev,
        uploadedImages: [...prev.uploadedImages, ...newUrls],
      }));
    } catch (err) {
      console.error(err);
      alert("Failed to upload image. Please ensure your Google Drive credentials are valid.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = async (index: number) => {
    const urlToRemove = formData.uploadedImages[index];

    // Optimistically remove from UI
    const updated = [...formData.uploadedImages];
    updated.splice(index, 1);
    setFormData((prev) => ({ ...prev, uploadedImages: updated }));

    try {
      await deleteProductImage({ data: urlToRemove });
    } catch (err) {
      console.error("Failed to delete from Drive", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      productName: formData.productName,
      productCode: formData.productCode,
      category: formData.category,
      description: formData.description,
      images: formData.uploadedImages,
      colors: formData.colors
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    if (editId) {
      await updateProduct({ data: { id: editId, updates: payload } });
    } else {
      await createProduct({ data: payload });
    }

    resetForm();
    router.invalidate();
  };

  const handleDelete = async (id: string) => {
    await deleteProduct({ data: id });
    router.invalidate();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-3xl font-bold text-primary">Manage Products</h2>
        <Button
          onClick={() => {
            if (isAdding) resetForm();
            else setIsAdding(true);
          }}
        >
          {isAdding ? "Cancel" : "Add Product"}
        </Button>
      </div>

      {isAdding && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 bg-card p-6 rounded-lg border border-border shadow-sm grid gap-4 md:grid-cols-2"
        >
          <div>
            <label className="block text-sm mb-1">Product Name</label>
            <input
              required
              value={formData.productName}
              onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Product Code</label>
            <input
              required
              value={formData.productCode}
              onChange={(e) => setFormData({ ...formData, productCode: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Category (Sets Drive Folder)</label>
            <input
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full border rounded p-2 text-sm"
              placeholder="e.g. Sofa Sets"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Colors (comma separated)</label>
            <input
              value={formData.colors}
              onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Description</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full border rounded p-2 text-sm"
              rows={3}
            ></textarea>
          </div>

          <div className="md:col-span-2 border rounded p-4 bg-muted/20">
            <label className="block text-sm font-medium mb-2">Product Images</label>
            <p className="text-xs text-muted-foreground mb-4">
              First image becomes the product thumbnail. Images are directly uploaded to Google
              Drive.
            </p>

            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              disabled={isUploading}
              className="mb-4 block text-sm"
            />
            {isUploading && (
              <p className="text-sm text-accent mb-4 animate-pulse">Uploading to Drive...</p>
            )}

            <div className="flex flex-wrap gap-4">
              {formData.uploadedImages.map((url, i) => (
                <div key={i} className="relative group border rounded p-1 bg-background">
                  {i === 0 && (
                    <span className="absolute top-0 left-0 bg-primary text-primary-foreground text-[10px] px-1 rounded-br z-10">
                      COVER
                    </span>
                  )}
                  <img src={url} alt={`img-${i}`} className="w-24 h-24 object-cover rounded" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(i)}
                    className="absolute -top-2 -right-2 bg-destructive text-white rounded-full w-6 h-6 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              ))}
              {formData.uploadedImages.length === 0 && (
                <div className="text-sm text-muted-foreground italic p-4 border border-dashed rounded w-full text-center">
                  No images uploaded yet.
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-2 mt-2">
            <Button type="submit" disabled={isUploading}>
              {editId ? "Update Product" : "Save Product"}
            </Button>
          </div>
        </form>
      )}

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-4 font-medium">Image</th>
              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">Code</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium">Added</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {products.map(
              (p: {
                id: string;
                images: string[];
                thumbnailImage?: string;
                productName: string;
                productCode: string;
                category: string;
                createdAt: string;
                description: string;
                colors: string[];
              }) => {
                const thumb = p.thumbnailImage || (p.images?.length ? p.images[0] : "");
                return (
                  <tr key={p.id} className="hover:bg-muted/50">
                    <td className="p-4">
                      {thumb ? (
                        <img src={thumb} alt="" className="w-12 h-12 rounded object-cover" />
                      ) : (
                        <div className="w-12 h-12 rounded bg-muted flex items-center justify-center text-xs">
                          No Img
                        </div>
                      )}
                    </td>
                    <td className="p-4 font-medium text-primary">{p.productName}</td>
                    <td className="p-4">{p.productCode}</td>
                    <td className="p-4">{p.category}</td>
                    <td className="p-4 text-muted-foreground whitespace-nowrap">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right space-x-3 whitespace-nowrap">
                      <a
                        href={`/products/${p.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:underline text-sm font-medium"
                      >
                        View
                      </a>
                      <button
                        onClick={() => handleEditClick(p)}
                        className="text-accent hover:underline text-sm font-medium"
                      >
                        Edit
                      </button>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <button className="text-destructive hover:underline text-sm font-medium">
                            Delete
                          </button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete{" "}
                              <strong>{p.productName}</strong> and all its images from Google Drive.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(p.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </td>
                  </tr>
                );
              },
            )}
            {products.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-muted-foreground">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
