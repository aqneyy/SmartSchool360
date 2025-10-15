import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./src/routes/authRoutes.js";

// Load environment variables from .env file
dotenv.config();

const app = express();

// --- Middleware ---
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

// --- MongoDB Connection ---
// The connection logic is handled directly here as per the Phase 1 plan.
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1); // Exit process with failure
  });

// --- Test Route ---
app.get("/", (req, res) => {
  res.send("SmartSchool360 Backend Running 🚀");
});

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
