import mongoose, { Document, Model, Schema } from "mongoose";

export interface ICategory extends Document {
  categoryName: string;
  categoryImage: string;
}

const CategorySchema = new Schema<ICategory>(
  {
    categoryName: { type: String, required: true, unique: true },
    categoryImage: { type: String, required: true },
  },
  { timestamps: true },
);

export const Category: Model<ICategory> =
  mongoose.models.Category || mongoose.model<ICategory>("Category", CategorySchema);
