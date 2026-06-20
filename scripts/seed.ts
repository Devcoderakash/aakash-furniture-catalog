import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "../apps/backend/src/utils/db";
import { AdminUser } from "../apps/backend/src/models/AdminUser";
import { Category } from "../apps/backend/src/models/Category";
import { Product } from "../apps/backend/src/models/Product";
import { CATEGORIES, PRODUCTS } from "../shared/ui/data/products";

async function seed() {
  try {
    await connectToDatabase();
    console.log("Connected to MongoDB");

    // 1. Seed Admin User
    const existingAdmin = await AdminUser.findOne({ email: "admin@aakashfurniture.com" });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash("admin123", 10);
      await AdminUser.create({
        email: "admin@aakashfurniture.com",
        name: "Admin User",
        passwordHash,
        role: "admin",
      });
      console.log("Admin user created (admin@aakashfurniture.com / admin123)");
    } else {
      console.log("Admin user already exists");
    }

    // 2. Seed Categories
    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
      console.log("Seeding categories...");
      const categoriesToSeed = CATEGORIES.map((c) => ({
        categoryName: c.name,
        categoryImage: c.image,
      }));
      await Category.insertMany(categoriesToSeed);
      console.log("Categories seeded");
    } else {
      console.log("Categories already exist");
    }

    // 3. Seed Products
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log("Seeding products...");
      // Map PRODUCTS mock to remove 'id' and just use the schema structure
      const productsToSeed = PRODUCTS.map((p) => {
        const { id, category, colors, ...rest } = p;
        return {
          ...rest,
          categoryId: category,
          availableColors: colors || [],
        };
      });
      await Product.insertMany(productsToSeed);
      console.log("Products seeded");
    } else {
      console.log("Products already exist");
    }

    console.log("Seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding:", error);
    process.exit(1);
  }
}

seed();
