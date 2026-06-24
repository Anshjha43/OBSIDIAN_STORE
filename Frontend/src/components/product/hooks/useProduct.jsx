import {
  createProduct,
  getAllProducts,
  deleteProduct,
  getProducts,
  getProductDetails,
  addNewVarients,
} from "../product.api.jsx";
import {
  SetSellerProduct,
  SetallProducts,
  SetproductDetails,
} from "../../../features/productSlice.jsx";
import { useDispatch } from "react-redux";

export const useProduct = () => {
  const dispatch = useDispatch();

  const handleCreateProduct = async (formData) => {
    try {
      const response = await createProduct(formData);

      return response.product;
    } catch (error) {
      console.error("Error creating product:", error);
    }
  };

  const handleGetAllProducts = async () => {
    try {
      const response = await getAllProducts();
      dispatch(SetSellerProduct(response.products));

      return response.products;
    } catch (error) {
      console.error("Error retrieving products:", error);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await deleteProduct(id);
      // Refresh the product list after deletion
      const response = await getAllProducts();
      dispatch(SetSellerProduct(response.products));
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleAllProducts = async () => {
    try {
      const response = await getProducts();

      dispatch(SetallProducts(response.Products));

      return response.Products;
    } catch (error) {
      console.error("Error retrieving products:", error);
    }
  };

  const handleProductDetails = async (id) => {
    try {
      const response = await getProductDetails(id);

      dispatch(SetproductDetails(response.product));

      return response.product;
    } catch (error) {
      console.error("Error retrieving product details:", error);
    }
  };

  const handleAddNewVarients = async (productId, data) => {
    try {
      const Data = await addNewVarients(productId, data);
      return Data;
    } catch (error) {
      console.error("Error adding new variants:", error);
    }
  };

  return {
    handleCreateProduct,
    handleGetAllProducts,
    handleDeleteProduct,
    handleAllProducts,
    handleProductDetails,
    handleAddNewVarients,
  };
};
