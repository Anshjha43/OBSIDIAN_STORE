import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const SellerRoute = ({ children }) => {
  const { user, loading } = useSelector((state) => state.auth);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== "seller") {
    return <Navigate to="/" />;
  }

  return children;
};

export default SellerRoute;
