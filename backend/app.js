import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import ownerRequestRoutes from "./routes/ownerRequestRoutes.js"; // ✅ NEW

// Routes
import userRoutes from "./routes/userRoutes.js";
import restaurantRoutes from "./routes/restaurantRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

// Middleware
import { protect } from "./middleware/authMiddleware.js";
import cors from "cors";

// Load env vars
dotenv.config();

// Connect to DB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middleware setup
app.use(cookieParser());
app.use(express.json());

// ✅ CORS setup (important for frontend connection)
app.use(
  cors({
    origin: "http://localhost:5173", // your React app URL
    credentials: true, // to allow cookies (JWT)
  })
);

// ✅ Routes
app.use("/api/auth", userRoutes);
app.use("/api/restaurants", protect, restaurantRoutes);
app.use("/api/orders", protect, orderRoutes);
app.use("/api/owner-requests", ownerRequestRoutes); // ✅ NEW ROUTE



// ✅ Health check route
app.get("/", (req, res) => {
  res.send("🍕 Zomato backend API is running fine!");
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
