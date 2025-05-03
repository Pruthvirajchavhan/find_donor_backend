import express from "express";
import {
  loginUser,
  logoutUser,
  profile,
  registerUser,
} from "../controllers/auth.controller.js";
import {
  loginUserValidator,
  registerUserValidator,
} from "../validator/auth.validator.js";
import validateRequest from "../middlewares/authValidator.middleware.js";
import isLogggedIn from "../middlewares/isLoggedIn.middleware.js";

const router = express.Router();

router
  .route("/register")
  .post(registerUserValidator(), validateRequest, registerUser);

router.route("/login").post(loginUserValidator(), validateRequest, loginUser);
router.route("/logout").get(isLogggedIn, logoutUser);
router.route("/profile").get(isLogggedIn, profile);

export default router;
