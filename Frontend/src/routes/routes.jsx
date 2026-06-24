import { Routes, Route } from "react-router-dom";

import Login from "../components/auth/pages/Login.jsx";
import Register from "../components/auth/pages/Register.jsx";
import SellerDashboard from "../components/product/pages/SellerDashbord.jsx";
import Createproduct from "../components/product/pages/Createproduct.jsx";
import Home from "../components/product/pages/Home.jsx";
import SellerRoute from "../components/Protected.jsx";
import ProductDetails from "../components/product/pages/ProductDetails.jsx";
import SellerproductDetails from "../components/product/pages/SellerproductDetails.jsx";
import Cart from "../components/cart/pages/Cart.jsx";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/seller/dashboard"
        element={
          <SellerRoute>
            <SellerDashboard />
          </SellerRoute>
        }
      />
      <Route
        path="/seller/createproduct"
        element={
          <SellerRoute>
            <Createproduct />
          </SellerRoute>
        }
      />
      <Route
        path="/seller/product/:productId"
        element={
          <SellerRoute>
            <SellerproductDetails />
          </SellerRoute>
        }
      />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
  );
};

export default AppRouter;
