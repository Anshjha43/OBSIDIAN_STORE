import express from "express";
import userMiddleware from "../middleware/usermiddleware.js";
import {
  addToCart,
  getCart,
  onQuantityChange,
  makePayment,
  savePaymentdetails,
} from "../controller/cart.controller.js";
import {
  cartValidation,
  cartUpdateValidation,
} from "../validation/cart.validation.js";

const cartRoute = express.Router();

cartRoute.get("/", userMiddleware, getCart);

cartRoute.post(
  "/add/:productId/:variantId",
  userMiddleware,
  cartValidation,
  addToCart,
);

cartRoute.patch(
  "/update/:itemId",
  userMiddleware,
  cartUpdateValidation,
  onQuantityChange,
);

cartRoute.post("/payment", userMiddleware, makePayment);

cartRoute.post("/payment/verify", userMiddleware, savePaymentdetails);

export default cartRoute;
