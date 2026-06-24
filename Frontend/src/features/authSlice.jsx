import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: true,
    error: null,
  },

  reducers: {
    Setuser: (state, action) => {
      console.log("Payload:", action.payload);
      state.user = action.payload;
    },
    Setloading: (state, action) => {
      state.loading = action.payload;
    },
    Seterror: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { Setuser, Setloading, Seterror } = authSlice.actions;
export default authSlice.reducer;
