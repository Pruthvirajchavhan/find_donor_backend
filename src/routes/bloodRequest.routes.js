import express from "express";
import isLogggedIn from "../middlewares/isLoggedIn.middleware.js";
import {
  createBloodRequest,
  deleteBloodRequestById,
  getAllBloodRequests,
  getBloodRequestById,
  updateBloodRequestById,
} from "../controllers/bloodRequest.controller.js";
import { bloodRequestValidator } from "../validator/auth.validator.js";
import validateRequest from "../middlewares/authValidator.middleware.js";

const router = express.Router();

router
  .route("/")
  .post(
    bloodRequestValidator(),
    validateRequest,
    isLogggedIn,
    createBloodRequest
  );
router.route("/").get(isLogggedIn, getAllBloodRequests);
router.route("/:requestId").get(isLogggedIn, getBloodRequestById);
router.route("/:requestId").put(isLogggedIn, updateBloodRequestById);
router.route("/:requestId").delete(isLogggedIn, deleteBloodRequestById);

export default router;
