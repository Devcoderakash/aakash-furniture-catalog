import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search, Plus, X, Upload, ExternalLink, Edit, Trash2 } from "lucide-react";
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
  const [tableSearch, setTableSearch] = useState("");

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
    id: string | number;
    productName: string;
    productCode: string;
    category: string;
    description: string;
    images?: string[];
    colors?: string[];
  }) => {
    setFormData({
      productName: p.productName,
      productCode: p.productCode,
      category: p.category,
      description: p.description,
      colors: (p.colors || []).join(", "),
      uploadedImages: [...(p.images || [])],
    });
    setEditId(String(p.id));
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

  const handleDelete = async (id: string | number) => {
    await deleteProduct({ data: String(id) });
    router.invalidate();
  };

  const filteredProducts = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.productName.toLowerCase().includes(q) ||
        p.productCode.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [products, tableSearch]);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1
            className="text-2xl lg:text-3xl font-bold text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Product Catalog
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage showroom furniture models, Drive image assets, and specifications.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => {
              if (isAdding) resetForm();
              else setIsAdding(true);
            }}
            className="rounded-xl font-semibold shadow-xs"
          >
            {isAdding ? (
              <>
                <X className="w-4 h-4 mr-1.5" />
                <span>Cancel</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-1.5" />
                <span>Add New Product</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Add / Edit Form Modal / Card */}
      {isAdding && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 bg-card p-6 sm:p-8 rounded-2xl border border-border shadow-sm grid gap-5 md:grid-cols-2 animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <div className="md:col-span-2 pb-2 border-b border-border flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-foreground">
                {editId ? "Edit Furniture Model" : "Add New Furniture Model"}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Fill out the specifications below. Image uploads automatically sync to Google Drive.
              </p>
            </div>
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground text-xs font-semibold px-2 py-1 rounded-lg hover:bg-muted transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Close</span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Product Name *
            </label>
            <input
              required
              value={formData.productName}
              onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
              className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/15"
              placeholder="e.g. Royal Teak 5-Seater Sofa"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Product Code *
            </label>
            <input
              required
              value={formData.productCode}
              onChange={(e) => setFormData({ ...formData, productCode: e.target.value })}
              className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm font-mono text-foreground outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/15"
              placeholder="e.g. AF-001"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Category (Sets Drive Directory) *
            </label>
            <input
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/15"
              placeholder="e.g. Sofa Sets, Beds, Dining Tables"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Available Colors & Finishes (comma separated)
            </label>
            <input
              value={formData.colors}
              onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
              className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/15"
              placeholder="e.g. Walnut, Teak, Charcoal Grey"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Full Description & Dimensions *
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/15 leading-relaxed"
              rows={3}
              placeholder="Provide frame materials, cushioning details, dimensions, and warranty notes."
            />
          </div>

          <div className="md:col-span-2 border border-border rounded-xl p-5 bg-stone-50/50">
            <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1">
              Product Images
            </label>
            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
              The first image is displayed as the primary catalog cover. Files upload directly into
              your Google Drive catalog folders.
            </p>

            <div className="flex items-center gap-3 mb-4">
              <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-secondary hover:text-secondary transition-colors shadow-2xs">
                <Upload className="w-3.5 h-3.5" />
                <span>Select Images from Computer</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={isUploading}
                  className="hidden"
                />
              </label>
              {isUploading && (
                <span className="text-xs text-secondary font-medium animate-pulse flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-ping" />
                  Uploading to Google Drive...
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              {formData.uploadedImages.map((url, i) => (
                <div
                  key={i}
                  className="relative group border border-border rounded-xl p-1 bg-card shadow-2xs overflow-hidden"
                >
                  {i === 0 && (
                    <span className="absolute top-1 left-1 bg-stone-900 text-[#d4af37] text-[9px] font-bold px-1.5 py-0.5 rounded-md z-10 shadow-xs">
                      COVER
                    </span>
                  )}
                  <img
                    src={url}
                    alt={`Preview ${i}`}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(i)}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs"
                    title="Remove image"
                  >
                    ×
                  </button>
                </div>
              ))}
              {formData.uploadedImages.length === 0 && (
                <div className="text-xs text-muted-foreground italic p-6 border border-dashed border-border rounded-xl w-full text-center bg-card">
                  No images attached yet. Select images above to upload.
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-2 pt-2 flex items-center justify-end gap-3">
            <Button type="button" variant="outline" onClick={resetForm} className="rounded-xl">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isUploading}
              className="rounded-xl font-semibold shadow-xs"
            >
              {editId ? "Update Product Details" : "Save and Publish Product"}
            </Button>
          </div>
        </form>
      )}

      {/* Table Search & Filter Bar */}
      <div className="mb-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <input
            type="search"
            value={tableSearch}
            onChange={(e) => setTableSearch(e.target.value)}
            placeholder="Filter by name, code, or category..."
            className="w-full rounded-xl border border-input bg-card pl-9 pr-3 py-2 text-xs text-foreground placeholder:text-muted-foreground outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 transition-all"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span>{" "}
          of {products.length} products
        </p>
      </div>

      {/* Products Data Table */}
      <div className="bg-card rounded-2xl border border-border shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/70 border-b border-border text-xs uppercase tracking-wider text-muted-foreground font-semibold">
              <tr>
                <th className="p-4 w-20">Media</th>
                <th className="p-4">Product Name</th>
                <th className="p-4">Code</th>
                <th className="p-4">Category</th>
                <th className="p-4">Added</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/80">
              {filteredProducts.map((p) => {
                const thumb = p.thumbnailImage || (p.images?.length ? p.images[0] : "");
                const createdDate = p.createdAt
                  ? new Date(p.createdAt).toLocaleDateString()
                  : "Catalog";
                return (
                  <tr key={p.id} className="hover:bg-muted/40 transition-colors">
                    <td className="p-4">
                      {thumb ? (
                        <img
                          src={thumb}
                          alt=""
                          className="w-12 h-12 rounded-lg object-cover border border-border/80"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-[10px] text-muted-foreground border border-border/80">
                          No Img
                        </div>
                      )}
                    </td>
                    <td className="p-4 font-semibold text-foreground">{p.productName}</td>
                    <td className="p-4 font-mono text-xs text-muted-foreground">
                      <span className="bg-muted px-2 py-1 rounded-md border border-border/60">
                        {p.productCode}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center rounded-md bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700">
                        {p.category}
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground text-xs whitespace-nowrap">
                      {createdDate}
                    </td>
                    <td className="p-4 text-right space-x-2 whitespace-nowrap">
                      <a
                        href={`http://localhost:5174/products/${p.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground px-2 py-1 rounded hover:bg-muted transition-colors"
                        title="View in public catalog"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        onClick={() => handleEditClick(p)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-amber-800 px-2.5 py-1.5 rounded-lg hover:bg-secondary/10 transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <button className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition-colors">
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="rounded-2xl">
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete this furniture item?</AlertDialogTitle>
                            <AlertDialogDescription className="text-sm">
                              This action will permanently delete <strong>{p.productName}</strong> (
                              {p.productCode}) and all linked media from Google Drive.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(p.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-xl"
                            >
                              Confirm Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </td>
                  </tr>
                );
              })}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-muted-foreground">
                    <p className="text-sm">No products found matching "{tableSearch}".</p>
                    {tableSearch && (
                      <button
                        onClick={() => setTableSearch("")}
                        className="mt-2 text-xs font-semibold text-secondary hover:underline"
                      >
                        Clear search filter
                      </button>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
