import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    currency: null,
    Total: null,
    items: [],
    loading: false,
  },

  reducers: {
    setCartItems: (state, action) => {
      state.items = action.payload.items || [];
      state.Total = action.payload.Total || 0;
      state.currency = action.payload.currency || "INR";
    },
    setCartLoading: (state, action) => {
      state.loading = action.payload;
    },
    additems: (state, action) => {
      state.items.push(action.payload);
    },
  },
});

export default cartSlice.reducer;
export const { additems, setCartItems, setCartLoading } = cartSlice.actions;
