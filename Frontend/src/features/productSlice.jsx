import { createSlice } from "@reduxjs/toolkit";
import reducer from "./authSlice";

export const productSlice = createSlice({
  name: "product",
  initialState: {
    SellerProduct: [],
    allProducts: [],
    productDetails: null,
  },

  reducers: {
    SetSellerProduct: (state, action) => {
      state.SellerProduct = action.payload;
    },
    SetallProducts: (state, action) => {
      state.allProducts = action.payload;
    },
    SetproductDetails: (state, action) => {
      state.productDetails = action.payload;
    },
  },
});

export const { SetSellerProduct, SetallProducts, SetproductDetails } =
  productSlice.actions;
export default productSlice.reducer;
