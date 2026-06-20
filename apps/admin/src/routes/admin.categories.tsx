import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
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

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-3xl font-bold text-primary">Manage Categories</h2>
        <Button
          onClick={() => {
            if (isAdding) resetForm();
            else setIsAdding(true);
          }}
        >
          {isAdding ? "Cancel" : "Add Category"}
        </Button>
      </div>

      {isAdding && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 bg-card p-6 rounded-lg border border-border shadow-sm grid gap-4 max-w-xl"
        >
          <div>
            <label className="block text-sm mb-1">Category Name</label>
            <input
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Image URL</label>
            <input
              required
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
          </div>
          <div>
            <Button type="submit">{editId ? "Update Category" : "Save Category"}</Button>
          </div>
        </form>
      )}

      <div className="bg-card rounded-lg border border-border overflow-hidden max-w-3xl">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-4 font-medium w-24">Image</th>
              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">Products</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {categories.map(
              (c: { id: string; image: string; name: string; productCount?: number }) => (
                <tr key={c.id} className="hover:bg-muted/50">
                  <td className="p-4">
                    <img src={c.image} alt="" className="w-16 h-12 rounded object-cover" />
                  </td>
                  <td className="p-4 font-medium text-primary">{c.name}</td>
                  <td className="p-4 text-muted-foreground">{c.productCount ?? 0} items</td>
                  <td className="p-4 text-right space-x-3 whitespace-nowrap">
                    <button
                      onClick={() => handleEditClick(c)}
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
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently delete the category <strong>{c.name}</strong>.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(c.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </td>
                </tr>
              ),
            )}
            {categories.length === 0 && (
              <tr>
                <td colSpan={4} className="p-8 text-center text-muted-foreground">
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
