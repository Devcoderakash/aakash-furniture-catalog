import { Router } from "express";
import { Category } from "../models/Category";
import { Product } from "../models/Product";
import { requireAuth } from "../middlewares/auth";

const router = Router();

// GET /api/categories
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find({}).sort({ createdAt: -1 }).lean();

    const mapped = await Promise.all(
      categories.map(async (c) => {
        const productCount = (await Product.countDocuments({ categoryId: c.categoryName })) || 0;
        return {
          id: c._id.toString(),
          name: c.categoryName,
          image: c.categoryImage,
          productCount,
          createdAt: c.createdAt ? new Date(c.createdAt).toISOString() : new Date().toISOString(),
        };
      }),
    );

    res.json(mapped);
  } catch (err) {
    console.error("GET /categories error:", err);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

// POST /api/categories
router.post("/", requireAuth, async (req, res) => {
  try {
    const { name, image } = req.body;
    const newCategory = new Category({ categoryName: name, categoryImage: image });
    const category = await newCategory.save();

    res.json({
      id: category._id.toString(),
      name: category.categoryName,
      image: category.categoryImage,
    });
  } catch (err) {
    console.error("POST /categories error:", err);
    res.status(500).json({ error: "Failed to create category" });
  }
});

// PUT /api/categories/:id
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const { name, image } = req.body;
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ error: "Not found" });

    // If name changed, we should ideally update all products with this categoryId.
    // For now, we'll just update the category itself.
    category.categoryName = name;
    category.categoryImage = image;
    await category.save();

    res.json({
      id: category._id.toString(),
      name: category.categoryName,
      image: category.categoryImage,
    });
  } catch (err) {
    console.error("PUT /categories/:id error:", err);
    res.status(500).json({ error: "Failed to update category" });
  }
});

// DELETE /api/categories/:id
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const result = await Category.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) return res.status(404).json({ error: "Not found" });
    res.json({ success: true });
  } catch (err) {
    console.error("DELETE /categories/:id error:", err);
    res.status(500).json({ error: "Failed to delete category" });
  }
});

export default router;
