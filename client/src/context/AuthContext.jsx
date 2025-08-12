import { createContext, useState } from "react";
import axiosInstance from "../utils/axiosConfig";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(); // step 1: create a context object to activate contextAPI

export default AuthContext;

export const AuthProvider = ({ children }) => {
  // step 2: Develop a local state for the logged-in user  info

  // Step3: local state for the logged in user info
  const [user, setUser] = useState(null);

  //   Step3: Persisted token: read from localstorage, or null if none
  const [token, setToken] = useState(() => {
    return JSON.parse(localStorage.getItem("token")) || null;
  });

  //   Step4: Flag to show a loading spinner or state during authentication calls
  const [authenticating, setAuthenticating] = useState(false);

  const navigate = useNavigate(); // Hook to redirect page

  // ====================== REGISTRATION CONTEXT =========================== step 5

  const handleUserRegistration = async (formData) => {
    setAuthenticating(true);

    try {
      // Call POST /api/auth/register with form data
      const { data } = await axiosInstance.post("/api/auth/register", formData);
      toast.success("Registration successful");

      // Save new token in already created local storage
      localStorage.setItem("token", JSON.stringify(data.token));
      setToken(data.token); // update setToken with the registration token in local storage
      setUser({ id: data.id }); // get the id of registered users
      navigate("/"); // Go to home page after successful registration
    } catch (err) {
      // If server returns a validation error mesage, show it

      if (err.response) {
        return toast.error(err.response?.data?.message);
      }

      toast.error("Something went wrong");
    } finally {
      setAuthenticating(false);
    }
  };

  // ======================== LOGGING CONTEXT =============================== step 6

  const handleUserLogging = async (formData) => {
    setAuthenticating(true);

    try {
      const { data } = await axiosInstance.post("/api/auth/login", formData);
      toast.success("Welcome Back!");

      localStorage.setItem("token", JSON.stringify(data.token));
      setToken(data.token);
      setUser({ id: data.id });

      navigate("/"); // Go to home page after successful registration
    } catch (err) {
      if (err.response) {
        return toast.error(err.response?.data?.message);
      }

      toast.error("Something went wrong");
    } finally {
      setAuthenticating(false);
    }
  };

  // ====================== PUT ALL THE CHILDREN INSIDE A CONTAINER ====================== STEP 7
  // What we expose to the rest of the files
  const contextData = {
    user,
    token,
    handleUserRegistration,
    handleUserLogging,
    authenticating,
  };

  // STEP 8: Wrap children in the provider, so they can access "context data"
  return (
    <AuthContext.Provider value={contextData}>{children}</AuthContext.Provider>
  );
};
