import axios from "axios";

const api = axios.create({
  baseURL: "/api/auth",
  withCredentials: true,
});

export const register = async ({
  fullname,
  email,
  password,
  contact,
  role,
}) => {
  try {
    const response = await api.post("/register", {
      fullname,
      email,
      password,
      contact,
      role,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const login = async ({ email, password }) => {
  try {
    const response = await api.post("/login", {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getme = async () => {
  const response = await api.get("/getme");
  return response.data;
};

export const logout = async () => {
  const response = await api.get("/logout");
  return response.data;
};
