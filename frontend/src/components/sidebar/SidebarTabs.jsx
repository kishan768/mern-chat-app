const SidebarTabs = ({ activeTab, setActiveTab }) => {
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
          className={`tab flex-1 ${activeTab === "requests" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("requests")}
        >
          Requests
        </button>
      </div>
    </div>
  );
};
export default SidebarTabs;
