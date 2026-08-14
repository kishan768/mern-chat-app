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
import { useLoaderData } from "react-router-dom";

const Sidebar = ({ selectedUser, handleSelectUser, unreadMessages }) => {
  const [activeTab, setActiveTab] = useState("friends");
  const { requests } = useLoaderData();
  // console.log(friends, users, requests);
  return (
    <aside className="flex flex-col w-full md:w-80 h-full bg-base-200 border-r border-base-300 ">
      {/* sidebar header  */}
      <div className="shrink-0 border-b p-3">
        <SidebarHeader />
      </div>
      <div className="p-3">
        <SearchBar />
      </div>
      {/* sidebar tab  */}
      <div className="shrink-0 p-2">
        <SidebarTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          requestCount={requests.length}
        />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-2">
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
