import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search, Plus, X, Edit, Trash2, FolderTree, Image as ImageIcon } from "lucide-react";
import {
  getCategories,
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/server-fns/categories";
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

export const Route = createFileRoute("/admin/categories")({
  loader: () => getCategories(),
  component: AdminCategories,
});

function AdminCategories() {
  const categories = Route.useLoaderData();
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [tableSearch, setTableSearch] = useState("");

  const [formData, setFormData] = useState({ name: "", image: "" });

  const resetForm = () => {
    setFormData({ name: "", image: "" });
    setEditId(null);
    setIsAdding(false);
  };

  const handleEditClick = (c: { id: string; name: string; image: string }) => {
    setFormData({ name: c.name, image: c.image });
    setEditId(c.id);
    setIsAdding(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      await updateCategory({ data: { id: editId, updates: formData } });
    } else {
      await createCategory({ data: formData });
    }
    resetForm();
    router.invalidate();
  };

  const handleDelete = async (id: string) => {
    await deleteCategory({ data: id });
    router.invalidate();
  };

  const filteredCategories = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c: { name: string }) => c.name.toLowerCase().includes(q));
  }, [categories, tableSearch]);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1
            className="text-2xl lg:text-3xl font-bold text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Furniture Categories
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Organize catalog groupings, cover hero imagery, and showroom sections.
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
                <span>Add Category</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Add / Edit Category Form */}
      {isAdding && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 bg-card p-6 sm:p-8 rounded-2xl border border-border shadow-sm grid gap-5 max-w-2xl animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <div className="pb-2 border-b border-border flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-foreground">
                {editId ? "Edit Category" : "Create New Category"}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Categories define top-level filters and organize Drive folder trees.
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
              Category Title *
            </label>
            <input
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/15"
              placeholder="e.g. Living Room Sofas, Teak Dining Tables"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Cover Image URL *
            </label>
            <input
              required
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/15"
              placeholder="https://images.unsplash.com/... or Google Drive URL"
            />
          </div>

          {/* Live Image Preview */}
          {formData.image && (
            <div className="p-3 border border-border rounded-xl bg-stone-50/50 flex items-center gap-4">
              <img
                src={formData.image}
                alt="Preview"
                className="w-20 h-16 object-cover rounded-lg border border-border shadow-2xs"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = "none";
                }}
              />
              <div className="text-xs text-muted-foreground">
                <span className="font-semibold text-foreground block">Cover Preview</span>
                This image will appear on the catalog homepage category card.
              </div>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <Button type="button" variant="outline" onClick={resetForm} className="rounded-xl">
              Cancel
            </Button>
            <Button type="submit" className="rounded-xl font-semibold shadow-xs">
              {editId ? "Update Category" : "Save Category"}
            </Button>
          </div>
        </form>
      )}

      {/* Filter / Search Bar */}
      <div className="mb-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <input
            type="search"
            value={tableSearch}
            onChange={(e) => setTableSearch(e.target.value)}
            placeholder="Search categories..."
            className="w-full rounded-xl border border-input bg-card pl-9 pr-3 py-2 text-xs text-foreground placeholder:text-muted-foreground outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 transition-all"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filteredCategories.length}</span>{" "}
          of {categories.length} categories
        </p>
      </div>

      {/* Categories Table */}
      <div className="bg-card rounded-2xl border border-border shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/70 border-b border-border text-xs uppercase tracking-wider text-muted-foreground font-semibold">
              <tr>
                <th className="p-4 w-24">Cover</th>
                <th className="p-4">Category Name</th>
                <th className="p-4">Products</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/80">
              {filteredCategories.map(
                (c: { id: string; image: string; name: string; productCount?: number }) => (
                  <tr key={c.id} className="hover:bg-muted/40 transition-colors">
                    <td className="p-4">
                      {c.image ? (
                        <img
                          src={c.image}
                          alt={c.name}
                          className="w-16 h-12 rounded-lg object-cover border border-border/80 shadow-2xs"
                        />
                      ) : (
                        <div className="w-16 h-12 rounded-lg bg-muted flex items-center justify-center text-muted-foreground border border-border/80">
                          <ImageIcon className="w-5 h-5 text-muted-foreground/60" />
                        </div>
                      )}
                    </td>
                    <td className="p-4 font-semibold text-foreground">
                      <div className="flex items-center gap-2">
                        <FolderTree className="w-4 h-4 text-secondary/70 shrink-0" />
                        <span>{c.name}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center rounded-md bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700">
                        {c.productCount ?? 0} {c.productCount === 1 ? "item" : "items"}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => handleEditClick(c)}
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
                            <AlertDialogTitle>Delete this category?</AlertDialogTitle>
                            <AlertDialogDescription className="text-sm">
                              This will remove <strong>{c.name}</strong> from catalog filters and
                              navigation. Products assigned to it will remain in database.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(c.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-xl"
                            >
                              Confirm Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </td>
                  </tr>
                ),
              )}
              {filteredCategories.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-muted-foreground">
                    <p className="text-sm">No categories found matching "{tableSearch}".</p>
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
