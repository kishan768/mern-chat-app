import { useState } from "react";
import { ChatWindow } from "../../components/chat";
import { Sidebar } from "../../components/sidebar";
import { customFetch } from "../../utils/Utils";
import { redirect } from "react-router-dom";
import { SocketProvider } from "../../context/SocketContext";
import { NotificationProvider } from "../../context/NotificationContext";
export const loader = async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return redirect("/login");
  try {
    const [friendsRes, usersRes, requestRes] = await Promise.all([
      customFetch.get("/users/friends"),
      customFetch.get("/users"),
      customFetch.get("/users/friends/request"),
    ]);

    return {
      friends: friendsRes.data[0].friends || [],
      users: usersRes.data,
      requests: requestRes.data.requests || [],
    };
  } catch (error) {
    console.log(error);
  }

  return null;
};
const Home = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  // console.log("selectedUser", selectedUser);
  const [unreadMessages, setUnreadMessages] = useState({});
  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setUnreadMessages((prev) => {
      const copy = { ...prev };
      delete copy[user._id];
      return copy;
    });
  };
  return (
    <SocketProvider>
      <NotificationProvider>
        <div className="flex h-screen w-full overflow-hidden">
          <div
            className={`w-full shrink-0 md:w-80 ${selectedUser ? "hidden md:block" : "block"}`}
          >
            <Sidebar
              selecteduser={selectedUser}
              handleSelectUser={handleSelectUser}
              unreadMessages={unreadMessages}
            />
          </div>
          <div
            className={`flex-1 min-w-0 ${selectedUser ? "block" : "hidden md:block"}`}
          >
            {/* <ChatArea /> */}
            <ChatWindow
              selectedUser={selectedUser}
              setUnreadMessages={setUnreadMessages}
              setSelectedUser={setSelectedUser}
            />
          </div>
        </div>
      </NotificationProvider>
    </SocketProvider>
  );
};

export default Home;
