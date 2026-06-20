import mongoose, { Document, Model, Schema } from "mongoose";

export interface IProduct extends Document {
  productName: string;
  productCode: string;
  categoryId: string;
  description: string;
  images: string[];
  thumbnailImage?: string;
  imageCount: number;
  availableColors?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    productCode: { type: String, required: true, unique: true },
    productName: { type: String, required: true },
    categoryId: { type: String, required: true },
    description: { type: String, required: true },
    availableColors: { type: [String], default: [] },
    images: { type: [String], default: [] },
    thumbnailImage: { type: String },
    imageCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

ProductSchema.index({ productName: "text" });
ProductSchema.index({ categoryId: 1 });

// If the model exists already (due to hot reloading), use it; otherwise create it.
export const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
