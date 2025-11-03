import Order from "../models/Order.js";
import Restaurant from "../models/Restaurant.js";

// 📌 Place new order
export const placeOrder = async (req, res) => {
  try {
    const { restaurant, items, totalAmount } = req.body;

    const newOrder = await Order.create({
      customer: req.user._id,
      restaurant,
      items,
      totalAmount,
    });

    res.status(201).json({ message: "Order placed successfully!", order: newOrder });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Get logged-in customer's orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .populate("restaurant", "name location")
      .populate("items.menuItem", "name price image");
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Owner: Get orders for their restaurant
export const getRestaurantOrders = async (req, res) => {
  try {
    const restaurantId = req.params.restaurantId;

    // Owner check
    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });

    if (restaurant.owner.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to view these orders" });
    }

    const orders = await Order.find({ restaurant: restaurantId })
      .populate("customer", "name email")
      .populate("items.menuItem", "name price");
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Update order status (owner/admin)
export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = req.body.status;
    await order.save();

    res.status(200).json({ message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ========================================
// backend/controllers/orderController.js (Add this function)
// ========================================

// 📌 Get all orders (Admin only)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("customer", "name email")
      .populate("restaurant", "name address")
      .populate("items.menuItem", "name price")
      .sort({ createdAt: -1 });
    
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


