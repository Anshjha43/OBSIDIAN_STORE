import { useState } from "react";
import AppRouter from "../routes/routes";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { useAuth } from "../components/auth/hook/auth.hook";
import { useCart } from "../components/cart/hooks/useCart";
import { setCartItems } from "../components/cart/state/cartSlice";

import "./App.css";

function App() {
  const user = useSelector((state) => state.auth.user);
  const { handleGetMe } = useAuth();
  const { handleGetCart } = useCart();
  const dispatch = useDispatch();

  useEffect(() => {
    handleGetMe();
  }, []);

  useEffect(() => {
    console.log("User changed:", user);
    if (user) {
      handleGetCart();
    } else {
      dispatch(setCartItems([]));
    }
  }, [user]);

  console.log(user);
  return <AppRouter />;
}

export default App;
