// backend/controllers/ownerRequestController.js
import OwnerRequest from "../models/OwnerRequest.js";
import User from "../models/userModel.js";

// ✅ Submit Owner Request (Customer only)
export const submitOwnerRequest = async (req, res) => {
  try {
    const { restaurantName, restaurantAddress, ownerPhone, businessLicense, reason } = req.body;

    // Check if user already has a pending request
    const existingRequest = await OwnerRequest.findOne({
      user: req.user._id,
      status: "pending",
    });

    if (existingRequest) {
      return res.status(400).json({ 
        message: "You already have a pending request. Please wait for admin approval." 
      });
    }

    // Check if user is already an owner
    if (req.user.role === "owner") {
      return res.status(400).json({ 
        message: "You are already an owner!" 
      });
    }

    // Create new request
    const newRequest = await OwnerRequest.create({
      user: req.user._id,
      restaurantName,
      restaurantAddress,
      ownerPhone,
      businessLicense,
      reason,
    });

    res.status(201).json({ 
      message: "Owner request submitted successfully! Please wait for admin approval.",
      request: newRequest 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get All Owner Requests (Admin only)
export const getAllOwnerRequests = async (req, res) => {
  try {
    const requests = await OwnerRequest.find()
      .populate("user", "name email phone")
      .populate("reviewedBy", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get My Owner Request Status (Customer)
export const getMyOwnerRequest = async (req, res) => {
  try {
    const request = await OwnerRequest.findOne({ 
      user: req.user._id 
    }).sort({ createdAt: -1 });

    if (!request) {
      return res.status(404).json({ message: "No request found" });
    }

    res.status(200).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Approve Owner Request (Admin only)
export const approveOwnerRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { adminComment } = req.body;

    const request = await OwnerRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (request.status !== "pending") {
      return res.status(400).json({ 
        message: `Request is already ${request.status}` 
      });
    }

    // Update request status
    request.status = "approved";
    request.adminComment = adminComment || "Your request has been approved!";
    request.reviewedAt = Date.now();
    request.reviewedBy = req.user._id;
    await request.save();

    // ✅ Change user role to 'owner'
    await User.findByIdAndUpdate(request.user, { role: "owner" });

    res.status(200).json({ 
      message: "Owner request approved! User is now an owner.",
      request 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Reject Owner Request (Admin only)
export const rejectOwnerRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { adminComment } = req.body;

    const request = await OwnerRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (request.status !== "pending") {
      return res.status(400).json({ 
        message: `Request is already ${request.status}` 
      });
    }

    // Update request status
    request.status = "rejected";
    request.adminComment = adminComment || "Your request has been rejected.";
    request.reviewedAt = Date.now();
    request.reviewedBy = req.user._id;
    await request.save();

    res.status(200).json({ 
      message: "Owner request rejected.",
      request 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete Owner Request (Admin only)
export const deleteOwnerRequest = async (req, res) => {
  try {
    const request = await OwnerRequest.findByIdAndDelete(req.params.requestId);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.status(200).json({ message: "Request deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};