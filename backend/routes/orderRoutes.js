
// ========================================
// backend/routes/orderRoutes.js (Updated)
// ========================================
import express from "express";
import {
  placeOrder,
  getMyOrders,
  getRestaurantOrders,
  updateOrderStatus,
  getAllOrders // Add this
} from "../controllers/orderController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Customer
router.post("/", protect, authorizeRoles("customer"), placeOrder);
router.get("/my", protect, authorizeRoles("customer"), getMyOrders);

// Owner/Admin
router.get(
  "/restaurant/:restaurantId",
  protect,
  authorizeRoles("owner", "admin"),
  getRestaurantOrders
);

router.put(
  "/:id/status",
  protect,
  authorizeRoles("owner", "admin"),
  updateOrderStatus
);

// Admin only - Get all orders
router.get(
  "/all",
  protect,
  authorizeRoles("admin"),
  getAllOrders
);

export default router;
