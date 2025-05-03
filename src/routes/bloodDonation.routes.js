import express from "express";
import {
  createDonation,
  deleteDonationById,
  getAllDonations,
  getAllDonationsById,
  updateDonationById,
} from "../controllers/bloodDonation.controller.js";
import isLogggedIn from "../middlewares/isLoggedIn.middleware.js";
import { bloodDonationValidator } from "../validator/auth.validator.js";
import validateRequest from "../middlewares/authValidator.middleware.js";

const router = express.Router();

router
  .route("/donate-blood")
  .post(bloodDonationValidator(), validateRequest, isLogggedIn, createDonation);

router.route("/donations").get(isLogggedIn, getAllDonations);
router.route("/:donationId").get(isLogggedIn, getAllDonationsById);
router.route("/:donationId").put(isLogggedIn, updateDonationById);
router.route("/:donationId").delete(isLogggedIn, deleteDonationById);

export default router;
