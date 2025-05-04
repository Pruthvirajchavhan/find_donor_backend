import { ApiError } from "../utils/apiError.util.js";
import { ApiResponse } from "../utils/apiResponse.util.js";
import asyncHandler from "../utils/asyncHandler.util.js";
import User from "../models/User.model.js";
import { generateAccessAnsRefreshToken } from "../utils/generateAccessRefreshToken.js";
import BloodDonation from "../models/BloodDonation.model.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
};

const registerUser = asyncHandler(async (req, res) => {
  const {
    fullName,
    email,
    mobileNo,
    location,
    bloodGroup,
    gender,
    password,
    confirmPassword,
  } = req.body;

  if (password !== confirmPassword) {
    return res
      .status(400)
      .json(new ApiError(400, "Password and Confirm Password do not match"));
  }

  const existingUser = await User.findOne({
    $or: [{ email }, { mobileNo }],
  });

  if (existingUser) {
    return res
      .status(400)
      .json(
        new ApiError(
          400,
          "User with this email or mobile number already exists"
        )
      );
  }

  const user = await User.create({
    fullName,
    email,
    mobileNo,
    location,
    bloodGroup,
    gender,
    password,
  });

  return res.status(201).json(
    new ApiResponse(
      201,
      {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        mobileNo: user.mobileNo,
        location: user.location,
        bloodGroup: user.bloodGroup,
        gender: user.gender,
        createdAt: user.createdAt,
      },
      "User registered successfully"
    )
  );
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json(new ApiError(400, "Invalid email or password"));
  }

  const isMatch = await user.matchPassword(password);

  if (!isMatch) {
    return res.status(400).json(new ApiError(400, "Invalid email or password"));
  }

  const { accessToken, refreshToken } = await generateAccessAnsRefreshToken(
    user._id
  );

  if (!accessToken || !refreshToken) {
    return res.status(500).json(new ApiError(500, "Token generation failed"));
  }

  res.cookie("refreshToken", refreshToken, cookieOptions);
  res.cookie("accessToken", accessToken, cookieOptions);

  const filterUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  return res
    .status(200)
    .json(new ApiResponse(200, filterUser, "User logged in successfully"));
});

const logoutUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(404).json(new ApiError(404, "User not found"));
  }

  user.refreshToken = undefined;
  await user.save({ validateBeforeSave: false });

  res.clearCookie("refreshToken", cookieOptions);
  res.clearCookie("accessToken", cookieOptions);

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "User logged out successfully"));
});

const profile = asyncHandler(async (req, res) => {
    const donations = await BloodDonation.find().populate('donor', 'name email bloodGroup'); 
    console.log(req.user.id)
    const user = await User.findById(req.user.id)
    const profileName = user.fullName
    const userId = user._id

    // yaha 'donor' field ko populate kar rahe hain
    // 'name email bloodGroup' mtlb sirf ye fields chahiye (optional hai)
    return res.status(200).json(new ApiResponse(200, {donations, profileName, userId}))
})

export { registerUser, loginUser, logoutUser, profile };
