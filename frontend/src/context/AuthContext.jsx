import { createContext, useContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuthContext = () => {
  return useContext(AuthContext);
};

export const AuthContextProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(
    JSON.parse(localStorage.getItem("chat-user")) || null,
  );
  const [rightWindow, setRightWindow] = useState("");
  return (
    <AuthContext.Provider
      value={{ authUser, setAuthUser, rightWindow, setRightWindow }}
    >
      {children}
    </AuthContext.Provider>
  );
};
