import axios from "axios";

const api = axios.create({
  baseURL: "/api/products",
  withCredentials: true,
});

export async function createProduct(formData) {
  const response = await api.post("/createproducts", formData);
  return response.data;
}

export async function getAllProducts() {
  const response = await api.get("/getproducts");
  return response.data;
}

export async function deleteProduct(id) {
  const response = await api.delete(`/deleteproduct/${id}`);
  return response.data;
}

export async function getProducts() {
  const response = await api.get("/getallproducts");
  return response.data;
}

export async function getProductDetails(id) {
  const response = await api.get(`/productdetails/${id}`);
  return response.data;
}

export async function addNewVarients(productId, data) {
  const formdata = new FormData();
  formdata.append("attributes", JSON.stringify(data.attributes));
  formdata.append("stock", data.stock);
  formdata.append("price", data.price);
  data?.images?.forEach((image) => {
    formdata.append("images", image.file);
  });

  const response = await api.post(`/${productId}/varients`, formdata);
  return response.data;
}
