import mongoose from "mongoose";
import BloodRequest from "../models/BloodRequest.model.js";
import { ApiError } from "../utils/apiError.util.js";
import { ApiResponse } from "../utils/apiResponse.util.js";
import asyncHandler from "../utils/asyncHandler.util.js";

// Create blood request
const createBloodRequest = asyncHandler(async (req, res) => {
  const { bloodGroup, unitsRequired, hospital, city, status } = req.body;

  // Assign requester from logged in user
  const requester = req.user.id;

  const existingRequest = await BloodRequest.findOne({ requester });

  if (existingRequest) {
    return res
      .status(400)
      .json(new ApiError(400, "You have already made a blood request."));
  }

  // Create new request
  const bloodRequest = await BloodRequest.create({
    requester,
    bloodGroup,
    unitsRequired,
    hospital,
    status,
    city,
  });

  if (!bloodRequest) {
    return res
      .status(500)
      .json(new ApiError(500, "Failed to create blood request"));
  }

  return res
    .status(201)
    .json(
      new ApiResponse(201, bloodRequest, "Blood request created successfully!")
    );
});

// Get all requests (Admin or public)
const getAllBloodRequests = asyncHandler(async (req, res) => {
  const requests = await BloodRequest.find().populate(
    "requester",
    "name email"
  );
  return res.status(200).json(new ApiResponse(200, requests));
});

// Get single request by ID
const getBloodRequestById = asyncHandler(async (req, res) => {
  const { requestId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(requestId)) {
    return res.status(400).json(new ApiError(400, "Invalid request ID format"));
  }

  const request = await BloodRequest.findById(requestId).populate(
    "requester",
    "name email"
  );

  if (!request) {
    return res.status(404).json(new ApiError(404, "Blood request not found"));
  }

  return res.status(200).json(new ApiResponse(200, request));
});

// Update blood request by requester
const updateBloodRequestById = asyncHandler(async (req, res) => {
  const { requestId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(requestId)) {
    return res.status(400).json(new ApiError(400, "Invalid request ID format"));
  }

  const request = await BloodRequest.findById(requestId);

  if (!request) {
    return res.status(404).json(new ApiError(404, "Blood request not found"));
  }

  // ✅ Authorization check
  if (request.requester.toString() !== req.user.id) {
    return res
      .status(403)
      .json(new ApiError(403, "You are not allowed to update this request"));
  }

  // Update allowed fields only
  const allowedUpdates = [
    "bloodGroup",
    "unitsRequired",
    "hospital",
    "city",
    "status",
  ];
  allowedUpdates.forEach((field) => {
    if (req.body[field] !== undefined) {
      request[field] = req.body[field];
    }
  });

  await request.save();

  return res
    .status(200)
    .json(new ApiResponse(200, request, "Blood request updated successfully"));
});

// Delete blood request by requester
const deleteBloodRequestById = asyncHandler(async (req, res) => {
  const { requestId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(requestId)) {
    return res.status(400).json(new ApiError(400, "Invalid request ID format"));
  }

  const request = await BloodRequest.findById(requestId);

  if (!request) {
    return res.status(404).json(new ApiError(404, "Blood request not found"));
  }

  // ✅ Authorization check
  if (request.requester.toString() !== req.user.id) {
    return res
      .status(403)
      .json(new ApiError(403, "You are not allowed to delete this request"));
  }

  await request.deleteOne();

  return res
    .status(200)
    .json(new ApiResponse(200, null, "Blood request deleted successfully"));
});

export {
  createBloodRequest,
  getAllBloodRequests,
  getBloodRequestById,
  updateBloodRequestById,
  deleteBloodRequestById,
};
