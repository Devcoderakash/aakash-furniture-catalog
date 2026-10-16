import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), "../../.env") });

import { connectToDatabase } from "./utils/db";

// Routes
import authRoutes from "./routes/auth";
import productRoutes from "./routes/products";
import categoryRoutes from "./routes/categories";

const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(helmet());
app.use(
  cors({
    origin: true, // Allow all origins during dev
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

// Connect Database
connectToDatabase().catch(console.error);

// Mount Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);

// Healthcheck
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(PORT as number, "0.0.0.0", () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
