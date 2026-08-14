import { useLoaderData } from "react-router-dom";

const SidebarTabs = ({ activeTab, setActiveTab, requestCount }) => {
  const { requests } = useLoaderData();
  return (
    <div className="px-4 pb-3">
      <div role="tablist" className="tabs tabs-box  tabs-border w-full">
        <button
          role="tab"
          className={`tab flex-1 ${activeTab === "friends" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("friends")}
        >
          Friends
        </button>
        <button
          role="tab"
          className={`tab flex-1 ${activeTab === "users" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>
        <button
          role="tab"
          className={`tab flex-1 relative inline-block ${activeTab === "requests" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("requests")}
        >
          Requests
          {requestCount > 0 && (
            <span className="badge badge-secondary absolute badge-xs top-0 right-0">
              {requests?.length}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
export default SidebarTabs;
