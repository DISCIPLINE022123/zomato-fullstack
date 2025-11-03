// backend/routes/ownerRequestRoutes.js
import express from "express";
import {
  submitOwnerRequest,
  getAllOwnerRequests,
  getMyOwnerRequest,
  approveOwnerRequest,
  rejectOwnerRequest,
  deleteOwnerRequest,
} from "../controllers/ownerRequestController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// ✅ Customer Routes
router.post("/submit", protect, authorizeRoles("customer"), submitOwnerRequest);
router.get("/my-request", protect, getMyOwnerRequest);

// ✅ Admin Routes
router.get("/all", protect, authorizeRoles("admin"), getAllOwnerRequests);
router.put("/:requestId/approve", protect, authorizeRoles("admin"), approveOwnerRequest);
router.put("/:requestId/reject", protect, authorizeRoles("admin"), rejectOwnerRequest);
router.delete("/:requestId", protect, authorizeRoles("admin"), deleteOwnerRequest);

export default router;