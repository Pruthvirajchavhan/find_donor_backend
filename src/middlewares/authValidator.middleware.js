import { validationResult } from "express-validator";
import { ApiError } from "../utils/apiError.util.js";

const validateRequest = (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (errors.isEmpty()) {
      return next();
    }

    const formattedErrors = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));

    return res
      .status(400)
      .json(new ApiError(400, "Validation Error", formattedErrors));
  } catch (error) {
    return res
      .status(500)
      .json(new ApiError(500, "Internal Server Error", error.message));
  }
};

export default validateRequest;
