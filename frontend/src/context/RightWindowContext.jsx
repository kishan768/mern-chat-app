import { createContext, useContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const RightWindowContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useRightWindowContext = () => {
  return useContext(RightWindowContext);
};

export const RightWindowContextProvider = ({ children }) => {
  const [startVideoCall, setStartVideoCall] = useState({
    call: false,
    id: "",
  });

  return (
    <RightWindowContext.Provider value={{ startVideoCall, setStartVideoCall }}>
      {children}
    </RightWindowContext.Provider>
  );
};
