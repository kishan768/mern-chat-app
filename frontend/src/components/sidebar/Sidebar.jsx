import { useState } from "react";
import {
  FriendList,
  RequestList,
  SearchBar,
  SidebarFooter,
  SidebarHeader,
  SidebarTabs,
  UserList,
} from "../sidebar";
import { useLoaderData } from "react-router-dom";

const Sidebar = ({ handleSelectUser, unreadMessages }) => {
  const [activeTab, setActiveTab] = useState("friends");
  const { requests, friends, users } = useLoaderData();
  console.log("request", requests);
  console.log("friends", friends);
  console.log("users", users);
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
            friends={friends}
            handleSelectUser={handleSelectUser}
            unreadMessages={unreadMessages}
          />
        )}
        {activeTab === "users" && <UserList users={users} />}
        {activeTab === "requests" && <RequestList requests={requests} />}
      </div>

      <SidebarFooter />
    </aside>
  );
};
export default Sidebar;
