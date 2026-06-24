import axios from "axios";

const api = axios.create({
  baseURL: "/api/cart",
  withCredentials: true,
});

export const addItemToCart = async ({ productId, varientId }) => {
  const response = await api.post(`/add/${productId}/${varientId}`);
  return response.data;
};

export const getCart = async () => {
  const response = await api.get("/");
  console.log("response", response);
  return response.data;
};

export const updateCartItemQuantity = async (itemId, quantity) => {
  const response = await api.patch(`/update/${itemId}`, { quantity });
  return response.data;
};

export const makePayment = async () => {
  const response = await api.post("/payment");
  return response.data;
};

export const savePaymentDetails = async ({
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
}) => {
  const response = await api.post("/payment/verify", {
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
  });
  return response.data;
};
