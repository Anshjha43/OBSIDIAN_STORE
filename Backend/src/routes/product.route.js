import { Router } from "express";
import { validateProduct } from "../validation/product.validation.js";
import authMiddleware from "../middleware/auth.middleware.js";
import multer from "multer";
import {
  createProduct,
  getAllSellerProducts,
  deleteProduct,
  getAllProducts,
  productDetails,
  sellerProductDetail,
} from "../controller/product.controller.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});
const Productrouter = Router();

// Define product-related routes here

Productrouter.post(
  "/createproducts",
  authMiddleware,
  upload.array("images", 5),
  validateProduct,
  createProduct,
);

Productrouter.get("/getproducts", authMiddleware, getAllSellerProducts);
Productrouter.delete("/deleteproduct/:id", authMiddleware, deleteProduct);
Productrouter.get("/getallproducts", getAllProducts);
Productrouter.get("/productdetails/:id", productDetails);
Productrouter.post(
  "/:productId/varients",
  authMiddleware,
  upload.array("images", 5),
  sellerProductDetail,
);
export default Productrouter;
