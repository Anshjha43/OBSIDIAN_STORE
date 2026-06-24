import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";
import Cartdetails from "../Dao/Cart.dao.js";
import paymentModel from "../models/payment.model.js";
import { createOrder } from "../services/payment.service.js";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils.js";
import Config from "../config/config.js";

export const addToCart = async (req, res) => {
  try {
    const { productId, variantId } = req.params;
    const { quentity = 1 } = req.body || {};

    const product = await productModel.findOne({
      _id: productId,
      "Varient._id": variantId,
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
        success: false,
      });
    }

    const varient = product.Varient.find(
      (varient) => varient._id.toString() === variantId,
    );

    if (!varient) {
      return res.status(404).json({
        message: "Variant not found",
        success: false,
      });
    }

    const stock = varient.stock;

    const cart =
      (await cartModel.findOne({
        user: req.user._id,
      })) ||
      (await cartModel.create({
        user: req.user._id,
      }));

    const existingItem = cart.items.find(
      (item) =>
        item.product.toString() === productId &&
        item.varient.toString() === variantId,
    );
    if (existingItem) {
      if (existingItem.quentity + quentity > stock) {
        return res.status(400).json({
          message: `Only ${stock} items left in stock`,
          success: false,
        });
      }
      await cartModel.findOneAndUpdate(
        {
          user: req.user._id,
          "items.product": productId,
          "items.varient": variantId,
        },
        {
          $inc: { "items.$.quentity": quentity },
        },
        {
          new: true,
        },
      );
      return res.status(200).json({
        message: "Cart updated successfully",
        success: true,
      });
    }

    // Product not in cart yet

    if (quentity > stock) {
      return res.status(400).json({
        message: `Only ${stock} items left in stock`,
        success: false,
      });
    }

    const itemPrice = varient.price?.amount ?? product.price;

    if (!itemPrice) {
      return res.status(400).json({
        message: "Price not available for this variant",
        success: false,
      });
    }

    cart.items.push({
      product: productId,
      varient: variantId,
      quentity,
      price: itemPrice,
    });

    await cart.save();

    return res.status(200).json({
      message: "Cart updated successfully",
      success: true,
    });
  } catch (err) {
    console.log("AddToCart Error:", err.message);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
export const getCart = async (req, res) => {
  try {
    const userId = req.user._id;

    const cart = await Cartdetails(userId);
    console.log(cart);
    if (!cart || cart.length === 0) {
      await cartModel.create({
        user: userId,
      });

      return res.status(200).json({
        success: true,
        cart: {
          items: [],
          Total: 0,
        },
      });
    }
    return res.status(200).json({
      success: true,
      message: "Cart fetched successfully",
      cart: cart[0],
    });
  } catch (err) {
    console.log("GetCart Error:", err.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
export const onQuantityChange = async (req, res) => {
  const { itemId } = req.params;
  const { quantity } = req.body;

  try {
    const cart = await cartModel
      .findOne({ user: req.user._id })
      .populate("items.product");

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
        success: false,
      });
    }

    const item = cart.items.id(itemId);

    if (!item) {
      return res.status(404).json({
        message: "Item not found in cart",
        success: false,
      });
    }

    if (!item.product) {
      return res.status(404).json({
        message: "Product associated with this item not found",
        success: false,
      });
    }

    const varient = item.product.Varient.find((v) =>
      v._id.equals(item.varient),
    );

    if (!varient) {
      return res.status(404).json({
        message: "Variant not found",
        success: false,
      });
    }

    if (quantity > varient.stock) {
      return res.status(400).json({
        message: `Only ${varient.stock} items left in stock`,
        success: false,
      });
    }

    item.quentity = quantity;

    await cart.save();

    const updatedCart = await Cartdetails(req.user._id);

    return res.status(200).json({
      message: "Cart updated successfully",
      success: true,
      cart: updatedCart[0],
    });
  } catch (error) {
    console.error("onQuantityChange Error:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const makePayment = async (req, res) => {
  try {
    const userId = req.user._id;

    const cartresult = await Cartdetails(userId);
    const cart = cartresult?.[0];
    console.log(cart);

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
        success: false,
      });
    }

    const Createorder = await createOrder({
      amount: cart.Total,
      currency: "INR",
    });

    const newPayment = await paymentModel.create({
      user: userId,
      razorpay: {
        orderId: Createorder.id,
      },
      status: "PENDING",
      price: cart.Total,
      orderItems: cart.items.map((item) => ({
        title: item.product.title,
        productId: item.product._id,
        varientId: item.varient._id,
        quantity: item.quentity,
        images: item.product.Varient?.images || item.product.images,
        description: item.product.description,
        price: item.product.price?.amount || item.product.price,
      })),
    });

    return res.status(200).json({
      success: true,
      message: "Payment created successfully",
      payment: newPayment,
    });
  } catch (err) {
    console.error("makePayment Error:", err);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const savePaymentdetails = async (req, res) => {
  try {
    const user = req.user._id;
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return res.status(400).json({
        message: "Payment details are required",
        success: false,
      });
    }

    const payment = await paymentModel.findOne({
      user,
      "razorpay.orderId": razorpayOrderId,
    });

    if (!payment) {
      return res.status(404).json({
        message: "Payment record not found",
        success: false,
      });
    }

    if (payment.status === "PENDING") {
      const verified = validatePaymentVerification(
        { order_id: razorpayOrderId, payment_id: razorpayPaymentId },
        razorpaySignature,
        Config.RAZORPAY_TEST_SECRET,
      );
      if (!verified) {
        return res.status(400).json({
          message: "Payment verification failed",
          success: false,
        });
      }

      payment.status = "SUCCESS";
      payment.razorpay.paymentId = razorpayPaymentId;
      payment.razorpay.signature = razorpaySignature;

      await payment.save();
    }

    return res.status(200).json({
      message: "Payment details saved successfully",
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};
