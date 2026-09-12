import { useState } from "react";
import { ChatWindow } from "../../components/chat";
import { Sidebar } from "../../components/sidebar";
import { customFetch } from "../../utils/Utils";
import { redirect } from "react-router-dom";
import { SocketProvider } from "../../context/SocketContext";
import { NotificationProvider } from "../../context/NotificationContext";
import { AuthProvider } from "../../context/AuthContext";
export const loader = async () => {
  try {
    const [friendsRes, usersRes, requestRes] = await Promise.all([
      // customFetch.get
      customFetch.get("/users/friends"),
      customFetch.get("/users"),
      customFetch.get("/users/friends/request"),
    ]);
    return {
      friends: friendsRes.data[0]?.friends || [],
      users: usersRes.data?.users || [],
      requests: requestRes.data?.requests || [],
      hasMoreUsers: usersRes.data.hasMore,
      nextCursor: usersRes.data.nextCursor,
    };
  } catch (error) {
    console.log(error);
    if (error.response?.status === 401) {
      return redirect("/login");
    }
  }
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
    <AuthProvider>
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
    </AuthProvider>
  );
};

export default Home;
