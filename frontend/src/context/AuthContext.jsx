import { createContext, useContext, useEffect, useState } from "react";
import { customFetch } from "../utils/Utils";

export const AuthContext = createContext();
export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const response = await customFetch.get("/users/me");
        setAuthUser(response?.data?.user);
      } catch (error) {
        console.log(error);
        setAuthUser(null);
      } finally {
        setLoading(false);
      }
    };
    getCurrentUser();
  }, []);
  const logoutUser = async () => {
    try {
      await customFetch.post("/auth/logout");
      setAuthUser(null);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <AuthContext.Provider value={{ authUser, loading, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};
