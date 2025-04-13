import { createContext, useState, useEffect, useContext } from "react";
import { useAuthContext } from "./AuthContext";
import io from "socket.io-client";

const SocketContext = createContext();

export const useSocketContext = () => {
  return useContext(SocketContext);
};

export const SocketContextProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  const { authUser } = useAuthContext();
  // const { setStartVideoCall } = useRightWindowContext();

  useEffect(() => {
    if (authUser) {
      const socket = io("https://mern-chat-app-t0de.onrender.com/", {
        query: {
          userId: authUser._id,
        },
      });

      setSocket(socket);
      //socket.on is used to listen to a specific event . can be used both on server and client side

      socket.on("getOnlineUser", (users) => {
        setOnlineUsers(users);
      });
      // socket.on("me", (id) => {
      //   console.log("me socket id", id);
      // });

      return () => socket.close();
    } else {
      if (socket) {
        socket.close();
        setSocket(null);
      }
    }
  }, [authUser]);
  return (
    <SocketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};
