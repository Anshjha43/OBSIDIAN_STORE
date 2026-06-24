import cartModel from "../models/cart.model.js";
import mongoose from "mongoose";
const Cartdetails = async (userId) => {
  return await cartModel.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $unwind: {
        path: "$items",
      },
    },
    {
      $lookup: {
        from: "products",
        localField: "items.product",
        foreignField: "_id",
        as: "items.product",
      },
    },
    {
      $unwind: {
        path: "$items.product",
      },
    },
    {
      $unwind: {
        path: "$items.product.Varient",
      },
    },
    {
      $match: {
        $expr: {
          $eq: ["$items.varient", "$items.product.Varient._id"],
        },
      },
    },
    {
      $addFields: {
        itemPrice: {
          $multiply: ["$items.quentity", "$items.product.Varient.price.amount"],
        },
      },
    },
    {
      $group: {
        _id: "$_id",
        Total: {
          $sum: "$itemPrice",
        },
        items: {
          $push: "$items",
        },
      },
    },
  ]);
};

export default Cartdetails;
