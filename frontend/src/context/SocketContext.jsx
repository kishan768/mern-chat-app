import { createContext, useState, useEffect, useContext } from "react";
import { io } from "socket.io-client";

const SocketContext = createContext();

export const useSocket = () => {
  return useContext(SocketContext);
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  // console.log(notifications);
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;
    const socketInstance = io("http://localhost:5000", {
      query: {
        userId: user._id,
      },
    });
    // socketInstance.on("connect", () => {
    //   console.log(`socket connected ${socketInstance.id}`);
    // });
    // socketInstance.on("welcome", (message) => console.log(message));

    setSocket(socketInstance);
    //socket.on is used to listen to a specific event . can be used both on server and client side
    //
    socketInstance.on("onlineUsers", (users) => {
      // console.log("online user", users);
      setOnlineUsers(users);
    });

    return () => socketInstance.disconnect();
  }, []);
  return (
    <SocketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};
