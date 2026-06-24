import mongoose from "mongoose";

const cartSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        required: true,
      },

      varient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product.Varient",
        required: true,
      },

      quentity: {
        type: Number,
        required: true,
      },

      price: {
        type: Number,
        required: true,
      },
    },
  ],
});

const cartModel = mongoose.model("cart", cartSchema);

export default cartModel;
