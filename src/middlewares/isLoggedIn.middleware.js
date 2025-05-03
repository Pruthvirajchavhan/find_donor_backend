import { ApiError } from "../utils/apiError.util.js";
import jwt from "jsonwebtoken";

const isLogggedIn = (req, res, next) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) {
      return res
        .status(401)
        .json(
          new ApiError(
            401,
            "No valid refresh token found. Authentication required to access this resource."
          )
        );
    }

    const user = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

    if (!user) {
      return res
        .status(401)
        .json(
          new ApiError(
            401,
            "Invalid or expired refresh token. Please log in again to obtain a new token."
          )
        );
    }

    req.user = user;

    next();
  } catch (error) {
    return res
      .status(401)
      .json(
        new ApiError(
          401,
          "An error occurred while verifying the refresh token. Please log in again."
        )
      );
  }
};

export default isLogggedIn;
