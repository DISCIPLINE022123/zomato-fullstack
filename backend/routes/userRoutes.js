// backend/routes/userRoutes.js
import express from "express";
import { 
  registerUser, 
  loginUser, 
  logoutUser,
  getAllUsers,
  suspendUser,
  deleteUser 
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// ✅ Auth Routes - Both /register AND /signup work
router.post("/signup", registerUser);  // Add this line for compatibility
router.post("/login", loginUser);
router.post("/logout", logoutUser);

// Admin Only Routes
router.get("/users", protect, authorizeRoles("admin"), getAllUsers);
router.put("/users/:id/suspend", protect, authorizeRoles("admin"), suspendUser);
router.delete("/users/:id", protect, authorizeRoles("admin"), deleteUser);

export default router;