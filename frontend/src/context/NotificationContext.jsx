import { createContext, useState, useContext, useEffect, useRef } from "react";
import { useSocket } from "./SocketContext";
import { playMessageSound } from "../utils/sound";
// import crypto from "crypto";
const NotificationContext = createContext();

export const useNotification = () => {
  return useContext(NotificationContext);
};

export const NotificationProvider = ({ children }) => {
  const { socket } = useSocket();
  const [notifications, setNotifications] = useState([]);

  //   console.log(showNotifications);
  useEffect(() => {
    if (!socket) return;
    const handleAccept = (data) => {
      setNotifications((prev) => [
        {
          id: Math.random(),
          type: "friendRequestAccepted",
          message: `${data.fullName} accepted your friend request`,
        },
        ...prev,
      ]);
      // sound
      playMessageSound();
    };
    const handleReject = (data) => {
      //   console.log(data);
      setNotifications((prev) => [
        {
          id: Math.random(),
          type: "friendRequestRejected",
          message: `${data.fullName} rejected your friend request`,
        },
        ...prev,
      ]);
      // sound
      playMessageSound();
    };
    const handleSendRequest = (data) => {
      //   console.log(data);
      setNotifications((prev) => [
        {
          id: Math.random(),
          type: "sendFriendRequest",
          message: `${data.fullName} send you a friend request`,
        },
        ...prev,
      ]);
      // sound
      playMessageSound();
    };

    socket.on("friendRequestAccepted", handleAccept);
    socket.on("friendRequestRejected", handleReject);
    socket.on("sendFriendRequest", handleSendRequest);

    return () => {
      socket.off("friendRequestAccepted", handleAccept);
      socket.off("friendRequestReject", handleReject);
      socket.off("sendFriendRequest", handleSendRequest);
    };
  }, [socket]);
  return (
    <NotificationContext.Provider value={{ notifications, setNotifications }}>
      {children}
    </NotificationContext.Provider>
  );
};
