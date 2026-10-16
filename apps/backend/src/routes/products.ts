import { Router } from "express";
import multer from "multer";
import { Product } from "../models/Product";
import { requireAuth } from "../middlewares/auth";
import {
  getOrCreateFolder,
  uploadFileToDrive,
  deleteFileFromDrive,
  extractFileIdFromUrl,
} from "../services/drive";

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// GET /api/products
router.get("/", async (req, res) => {
  try {
    const { category, search, limit, skip } = req.query;
    const query: Record<string, unknown> = {};

    if (category) query.categoryId = category;
    if (search) query.$text = { $search: search as string };

    const q = Product.find(query).sort({ createdAt: -1 }).lean();

    if (skip) q.skip(parseInt(skip as string, 10));

    const parsedLimit = limit ? parseInt(limit as string, 10) : 1000;
    q.limit(Math.min(parsedLimit, 1000));

    const products = await q;

    const mapped = products.map((p) => ({
      id: p._id.toString(),
      productCode: p.productCode,
      productName: p.productName,
      category: p.categoryId,
      description: p.description,
      images: p.images ? [...p.images] : [],
      thumbnailImage: p.thumbnailImage,
      imageCount: p.imageCount,
      colors: p.availableColors ? [...p.availableColors] : [],
      createdAt: p.createdAt ? new Date(p.createdAt).toISOString() : new Date().toISOString(),
    }));

    res.json(mapped);
  } catch (err) {
    console.error("GET /products error:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// GET /api/products/:id
router.get("/:id", async (req, res) => {
  try {
    const p = await Product.findById(req.params.id).lean();
    if (!p) return res.status(404).json({ error: "Not found" });

    res.json({
      id: p._id.toString(),
      productCode: p.productCode,
      productName: p.productName,
      category: p.categoryId,
      description: p.description,
      images: p.images ? [...p.images] : [],
      thumbnailImage: p.thumbnailImage,
      imageCount: p.imageCount,
      colors: p.availableColors ? [...p.availableColors] : [],
      createdAt: p.createdAt ? new Date(p.createdAt).toISOString() : new Date().toISOString(),
    });
  } catch (err) {
    console.error("GET /products/:id error:", err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

// POST /api/products
router.post("/", requireAuth, async (req, res) => {
  try {
    const { productCode, productName, categoryId, description, availableColors } = req.body;
    const newProduct = new Product({
      productCode,
      productName,
      categoryId,
      description,
      availableColors: availableColors || [],
      images: [],
      imageCount: 0,
    });
    await newProduct.save();
    res.json({ id: newProduct._id.toString(), success: true });
  } catch (err) {
    console.error("POST /products error:", err);
    res.status(500).json({ error: "Failed to create product" });
  }
});

// PUT /api/products/:id
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const { productName, categoryId, description, availableColors } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Not found" });

    product.productName = productName;
    product.categoryId = categoryId;
    product.description = description;
    if (availableColors) {
      product.availableColors = availableColors;
    }

    await product.save();
    res.json({ success: true });
  } catch (err) {
    console.error("PUT /products/:id error:", err);
    res.status(500).json({ error: "Failed to update product" });
  }
});

// DELETE /api/products/:id
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const result = await Product.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) return res.status(404).json({ error: "Not found" });
    res.json({ success: true });
  } catch (err) {
    console.error("DELETE /products/:id error:", err);
    res.status(500).json({ error: "Failed to delete product" });
  }
});

// POST /api/products/upload-image
router.post("/upload-image", requireAuth, upload.single("file"), async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: "No file provided" });

    const categoryName = req.body.categoryName || "Uncategorized";
    const rootFolderId = await getOrCreateFolder("Aakash_Furniture_Images");
    const productFolderId = await getOrCreateFolder(categoryName, rootFolderId);

    const publicUrl = await uploadFileToDrive(
      file.buffer,
      file.mimetype,
      file.originalname,
      productFolderId,
    );

    res.json({ success: true, url: publicUrl });
  } catch (err) {
    console.error("Upload image error:", err);
    res.status(500).json({ error: "Failed to upload image" });
  }
});

// DELETE /api/products/delete-image
router.delete("/delete-image", requireAuth, async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: "URL is required" });

    const fileId = extractFileIdFromUrl(url);
    if (fileId) {
      await deleteFileFromDrive(fileId);
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Delete image error:", err);
    res.status(500).json({ error: "Failed to delete image" });
  }
});

export default router;
