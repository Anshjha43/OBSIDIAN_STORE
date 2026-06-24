import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    razorpay: {
      orderId: String,
      paymentId: String,
      signature: String,
    },

    status: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED"],
      default: "PENDING",
    },
    price: {
      type: Number,
      required: true,
    },
    orderItems: [
      {
        title: String,
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "product",
        },
        varientId: {
          type: mongoose.Schema.Types.ObjectId,
        },
        quantity: Number,
        images: [{ url: String }],
        description: String,
        price: Number,
      },
    ],
  },
  { timestamps: true },
);

const paymentModel = mongoose.model("payment", paymentSchema);

export default paymentModel;
