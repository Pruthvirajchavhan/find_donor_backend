import { ApiError } from "./apiError.util.js";
import User from "../models/User.model.js";

const generateAccessAnsRefreshToken = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    return res.status(404).json(new ApiError(404, "User not found"));
  }
  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();

  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });
  return { accessToken, refreshToken };
};

export { generateAccessAnsRefreshToken };
