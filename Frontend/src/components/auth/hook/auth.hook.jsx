import { register, login, getme, logout } from "../auth.api";
import { Setuser, Setloading, Seterror } from "../../../features/authSlice";
import { useDispatch } from "react-redux";

export const useAuth = () => {
  const dispatch = useDispatch();

  const handleregister = async ({
    fullname,
    email,
    password,
    contact,
    role = "buyer",
  }) => {
    try {
      dispatch(Setloading(true));
      const response = await register({
        fullname,
        email,
        password,
        contact,
        role,
      });
      dispatch(Setuser(response.user));
      dispatch(Setloading(false));
    } catch (error) {
      dispatch(Seterror(error.message));
      dispatch(Setloading(false));
    }
  };

  const handlelogin = async ({ email, password, role }) => {
    try {
      dispatch(Setloading(true));
      const response = await login({ email, password, role });
      dispatch(Setuser(response.user));
      dispatch(Setloading(false));
    } catch (error) {
      dispatch(Seterror(error.message));
      dispatch(Setloading(false));
    }
  };

  const handleGetMe = async () => {
    try {
      dispatch(Setloading(true));

      const response = await getme();
      console.log("API Response:", response);

      dispatch(Setuser(response.data));
    } catch (error) {
      dispatch(Seterror(error.message));
    } finally {
      dispatch(Setloading(false));
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      dispatch(Setuser(null));
    } catch (error) {
      dispatch(Seterror(error.message));
    }
  };

  return { handleregister, handlelogin, handleGetMe, handleLogout };
};
