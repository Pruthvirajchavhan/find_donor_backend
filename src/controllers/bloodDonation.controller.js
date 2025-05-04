import mongoose from "mongoose";
import BloodDonation from "../models/BloodDonation.model.js";
import { ApiError } from "../utils/apiError.util.js";
import { ApiResponse } from "../utils/apiResponse.util.js";
import asyncHandler from "../utils/asyncHandler.util.js";
import User from "../models/User.model.js";

const createDonation = asyncHandler(async (req, res) => {
  let { donor, name, bloodGroup, donationDate, location, unitsDonated } = req.body;

  donor = req.user.id;
  const user = await User.findById(req.user.id)

  name = user.fullName

  const userDonor = await BloodDonation.findOne({ donor });

  if (userDonor) {
    return res
      .status(400)
      .json(new ApiError(400, "This donor has already made a donation."));
  }

  const donorCreated = await BloodDonation.create({
    donor,
    name,
    bloodGroup,
    donationDate,
    location,
    unitsDonated,
  });

  if (!donorCreated) {
    return res
      .status(500)
      .json(
        new ApiError(
          500,
          "An error occurred while saving the blood donation. Please try again later."
        )
      );
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, donorCreated, "Blood donation created successfully!")
    );
});

const getAllDonations = asyncHandler(async (req, res) => {
  const allDonations = await BloodDonation.find();
  return res.status(200).json(new ApiResponse(201, allDonations));
});

const getAllDonationsById = asyncHandler(async (req, res) => {
  let { donationId } = req.params;

  donationId = donationId.trim(); // ✅ Remove unwanted spaces/newlines

  if (!donationId) {
    return res.status(400).json(new ApiError(400, "Donation ID is required"));
  }

  if (!mongoose.Types.ObjectId.isValid(donationId)) {
    return res
      .status(400)
      .json(new ApiError(400, "Invalid donation ID format"));
  }

  const bloodDonor = await BloodDonation.findById(donationId);

  if (!bloodDonor) {
    return res
      .status(400)
      .json(new ApiError(400, "Please provide correct donation ID"));
  }

  return res.status(200).json(new ApiResponse(200, bloodDonor));
});

const updateDonationById = asyncHandler(async (req, res) => {
  const { donationId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(donationId)) {
    return res
      .status(400)
      .json(new ApiError(400, "Invalid donation ID format"));
  }

  const updatedDonation = await BloodDonation.findByIdAndUpdate(
    donationId,
    req.body,
    { new: true, runValidators: true }
  );

  if (!updatedDonation) {
    return res.status(404).json(new ApiError(404, "Donation record not found"));
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, updatedDonation, "Donation updated successfully")
    );
});

const deleteDonationById = asyncHandler(async (req, res) => {
  const { donationId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(donationId)) {
    return res.status(400).json(new ApiError(400, "Invalid donation ID format"));
  }

  const deletedDonation = await BloodDonation.findByIdAndDelete(donationId);

  if (!deletedDonation) {
    return res.status(404).json(new ApiError(404, "Donation record not found"));
  }

  return res
    .status(200)
    .json(new ApiResponse(200, deletedDonation, "Donation deleted successfully"));
});


export {
  createDonation,
  getAllDonations,
  getAllDonationsById,
  updateDonationById,
  deleteDonationById
};
