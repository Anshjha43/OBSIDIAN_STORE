import Productmodel from "../models/product.model.js";
import UserModel from "../models/user.model.js";

import { uploadImage } from "../services/storage.service.js";

export const createProduct = async (req, res) => {
  try {
    const user = req.user._id;
    const { title, price, currency, description } = req.body;

    const images = await Promise.all(
      req.files.map(async (file) => {
        const uploadedImage = await uploadImage({
          buffer: file.buffer,
          filename: file.originalname,
        });

        return {
          url: uploadedImage.url,
        };
      }),
    );

    const product = await Productmodel.create({
      title,
      price,
      currency,
      description,
      images,
      seller: user,
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ message: "Server error" });
    console.log(error);
  }
};

export const getAllSellerProducts = async (req, res) => {
  try {
    const user = req.user._id;
    const products = await Productmodel.find({ seller: user });
    res.status(200).json({
      message: "Products retrieved successfully",
      products,
    });
  } catch (error) {
    console.error("Error retrieving products:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const user = req.user._id;
    const { id } = req.params;

    const product = await Productmodel.findOneAndDelete({
      _id: id,
      seller: user,
    });

    if (!product) {
      return res
        .status(404)
        .json({ message: "Product not found or not authorized" });
    }

    res.status(200).json({
      message: "Product deleted successfully",
      product,
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllProducts = async (req, res) => {
  const Products = await Productmodel.find();

  if (!Products) {
    return res.status(404).json({ message: "Products not found" });
  }

  return res.status(200).json({
    message: "Products retrieved successfully",
    Products,
  });
};

export const productDetails = async (req, res) => {
  const { id } = req.params;

  const product = await Productmodel.findById(id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.status(200).json({
    message: "Product retrieved successfully",
    product,
  });
};

export const sellerProductDetail = async (req, res) => {
  const { productId } = req.params;
  const user = req.user._id;
  const files = req.files;

  const Product = await Productmodel.findOne({
    _id: productId,
    seller: user,
  });

  if (!Product) {
    return res.status(404).json({
      message: "product not found",
      success: false,
    });
  }

  let images = [];

  if (files?.length > 0) {
    images = await Promise.all(
      files.map(async (file) => {
        const uploadedImage = await uploadImage({
          buffer: file.buffer,
          filename: file.originalname,
        });
        return { url: uploadedImage.url };
      }),
    );
  }

  const price = Number(req.body.price);
  const stock = Number(req.body.stock);
  const attributes = JSON.parse(req.body.attributes || "{}");

  Product.Varient.push({
    images,
    price: { amount: price },
    stock,
    attributes,
  });

  await Product.save();

  return res.status(200).json({
    message: "Product detail added successfully",
    success: true,
    Product,
  });
};
