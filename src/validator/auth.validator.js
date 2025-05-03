import { body } from "express-validator";

const registerUserValidator = () => {
  return [
    body("fullName")
      .notEmpty()
      .withMessage("Full name is required")
      .isLength({ min: 3 })
      .withMessage("Full name must be at least 3 characters")
      .matches(/^[a-zA-Z\s]+$/)
      .withMessage("Full name must contain only letters and spaces"),

    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Invalid email format"),

    body("mobileNo")
      .notEmpty()
      .withMessage("Mobile number is required")
      .isLength({ min: 10, max: 10 })
      .withMessage("Mobile number must be 10 digits")
      .matches(/^[6-9]\d{9}$/)
      .withMessage("Mobile number must be valid Indian 10-digit number"),

    body("location")
      .notEmpty()
      .withMessage("Location is required")
      .isLength({ min: 2 })
      .withMessage("Location must be at least 2 characters"),

    body("bloodGroup")
      .notEmpty()
      .withMessage("Blood group is required")
      .isIn(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"])
      .withMessage("Invalid blood group"),

    body("gender")
      .notEmpty()
      .withMessage("Gender is required")
      .isIn(["male", "female", "other"])
      .withMessage("Invalid gender value"),

    body("password")
      .notEmpty()
      .withMessage("Password is required")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long")
      .matches(/[A-Z]/)
      .withMessage("Password must contain at least one uppercase letter")
      .matches(/[a-z]/)
      .withMessage("Password must contain at least one lowercase letter")
      .matches(/[0-9]/)
      .withMessage("Password must contain at least one number")
      .matches(/[@$!%*?&]/)
      .withMessage("Password must contain at least one special character"),
  ];
};

const loginUserValidator = () => {
  return [
    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Invalid email format"),
    body("password")
      .notEmpty()
      .withMessage("Password is required")
  ];
};

const bloodDonationValidator = () => {
  return [
    body("bloodGroup")
      .notEmpty()
      .withMessage("Blood group is required")
      .isIn(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"])
      .withMessage("Invalid blood group"),

    body("location")
      .notEmpty()
      .withMessage("Location is required")
      .isLength({ min: 2 })
      .withMessage("Location must be at least 2 characters"),

    body("unitsDonated")
      .notEmpty()
      .withMessage("Units donated is required")
      .isInt({ min: 1 })
      .withMessage("Units donated must be a positive integer"),
  ];
};

const bloodRequestValidator = () => {
  return [
    body("bloodGroup")
      .notEmpty()
      .withMessage("Blood group is required")
      .isIn(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"])
      .withMessage("Invalid blood group"),

    body("unitsRequired")
      .notEmpty()
      .withMessage("Units required is required")
      .isInt({ min: 1 })
      .withMessage("Units required must be a positive integer"),

    body("hospital")
      .optional()
      .isLength({ min: 2 })
      .withMessage("Hospital name must be at least 2 characters"),

    body("city")
      .optional()
      .isLength({ min: 2 })
      .withMessage("City name must be at least 2 characters"),
  ];
};

export { registerUserValidator, loginUserValidator, bloodDonationValidator, bloodRequestValidator };
