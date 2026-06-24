import { body, validationResult } from "express-validator";

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  } else {
    next();
  }
};

export const validateProduct = [
  body("title").notEmpty().withMessage("Product title is required"),
  body("price").isNumeric().withMessage("Price must be a number"),
  body("description").notEmpty().withMessage("Description is required"),
  body("currency").notEmpty().withMessage("Currency is required"),
  body("images").custom((value, { req }) => {
    if (!req.files || req.files.length === 0) {
      throw new Error("At least one image is required");
    }
    return true;
  }),
  validate,
];
