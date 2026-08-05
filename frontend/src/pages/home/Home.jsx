import { useState } from "react";
import { ChatWindow } from "../../components/chat";
import { Sidebar } from "../../components/sidebar";
import { customFetch } from "../../utils/Utils";
import { redirect } from "react-router-dom";
import { SocketProvider } from "../../context/SocketContext";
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
      <div className="flex h-screen">
        <Sidebar
          selecteduser={selectedUser}
          handleSelectUser={handleSelectUser}
          unreadMessages={unreadMessages}
        />
        <div className="flex-1 ">
          {/* <ChatArea /> */}
          <ChatWindow
            selectedUser={selectedUser}
            setUnreadMessages={setUnreadMessages}
          />
        </div>
      </div>
    </SocketProvider>
  );
};

export default Home;
