import { createContext, useState, useEffect, useContext } from "react";
import { io } from "socket.io-client";
import { useAuth } from "./AuthContext";

const SocketContext = createContext();

export const useSocket = () => {
  return useContext(SocketContext);
};
4;

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const { authUser, loading } = useAuth();
  // console.log(socket);
  useEffect(() => {
    if (loading) return;
    if (!authUser) {
      return;
    }
    const socketInstance = io("https://chat-app-backend-weq0.onrender.com", {
      query: {
        userId: authUser._id,
      },
    });

    setSocket(socketInstance);
    //socket.on is used to listen to a specific event . can be used both on server and client side
    //
    socketInstance.on("onlineUsers", (users) => {
      // console.log("online user", users);
      setOnlineUsers(users);
    });

    return () => socketInstance.disconnect();
  }, [authUser, loading]);
  return (
    <SocketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};
