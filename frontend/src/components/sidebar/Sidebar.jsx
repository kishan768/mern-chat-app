import { useState } from "react";
import SearchBar from "../SearchBar";
import {
  FriendList,
  RequestList,
  SidebarFooter,
  SidebarHeader,
  SidebarTabs,
  UserList,
} from "../sidebar";

const Sidebar = ({ selectedUser, handleSelectUser, unreadMessages }) => {
  const [activeTab, setActiveTab] = useState("friends");
  // const { friends, users, requests } = useLoaderData();
  // console.log(friends, users, requests);
  return (
    <aside className="w-80 h-screen bg-base-200 border-r border-base-300 flex flex-col">
      <SidebarHeader />
      <div className="p-4">
        <SearchBar />
      </div>
      {/* sidebar tab  */}
      <SidebarTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "friends" && (
          <FriendList
            handleSelectUser={handleSelectUser}
            unreadMessages={unreadMessages}
          />
        )}
        {activeTab === "users" && <UserList />}
        {activeTab === "requests" && <RequestList />}
      </div>

      <SidebarFooter />
    </aside>
  );
};
export default Sidebar;
