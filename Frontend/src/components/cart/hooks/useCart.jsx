import { setCartItems, setCartLoading } from "../state/cartSlice.jsx";
import {
  addItemToCart,
  getCart,
  updateCartItemQuantity,
  makePayment,
  savePaymentDetails,
} from "../services/cart.api.jsx";
import { useDispatch } from "react-redux";

export const useCart = () => {
  const dispatch = useDispatch();

  const handleAdditemsToCart = async ({ productId, varientId }) => {
    const response = await addItemToCart({ productId, varientId });
    return response;
  };

  const handleGetCart = async () => {
    try {
      dispatch(setCartLoading(true));
      const response = await getCart();
      console.log(response.cart);
      if (response.success) {
        dispatch(setCartItems(response.cart));
      }
      return response;
    } catch (err) {
      console.log("Get cart error:", err);
    } finally {
      dispatch(setCartLoading(false));
    }
  };

  const handleUpdateQuantity = async (itemId, quantity) => {
    try {
      const response = await updateCartItemQuantity(itemId, quantity);
      if (response.success) {
        dispatch(setCartItems(response.cart));
        return response;
      }
    } catch (err) {
      console.log("Update quantity error:", err);
    }
  };

  const handlemakePayment = async () => {
    try {
      const response = await makePayment();
      return response;
    } catch (err) {
      console.log("Make payment error:", err);
    }
  };

  const handleSavePaymentdetails = async ({
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
  }) => {
    try {
      const response = await savePaymentDetails({
        razorpayOrderId,
        razorpayPaymentId,
        razorpaySignature,
      });
      return response;
    } catch (err) {
      console.log("Save payment details error:", err);
    }
  };

  return {
    handleAdditemsToCart,
    handleGetCart,
    handleUpdateQuantity,
    handlemakePayment,
    handleSavePaymentdetails,
  };
};
