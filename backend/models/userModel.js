
// ========================================
// backend/models/userModel.js (Updated - Add isSuspended field)
// ========================================
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: { 
    type: String,
    enum: ["customer", "owner", "admin"],
    default: "customer" 
  },
  isSuspended: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;