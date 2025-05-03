import express from "express";
import isLogggedIn from "../middlewares/isLoggedIn.middleware.js";
import { createBloodRequest, deleteBloodRequestById, getAllBloodRequests, getBloodRequestById, updateBloodRequestById } from "../controllers/bloodRequest.controller.js";

const router = express.Router();

router.route("/blood-requests").post(isLogggedIn, createBloodRequest);
router.route("/blood-requests").get(isLogggedIn, getAllBloodRequests);
router.route("/blood-requests/:requestId").get(isLogggedIn, getBloodRequestById);
router.route("/blood-requests/:requestId").put(isLogggedIn, updateBloodRequestById);
router
  .route("/blood-requests/:requestId")
  .delete(isLogggedIn, deleteBloodRequestById);

export default router;
