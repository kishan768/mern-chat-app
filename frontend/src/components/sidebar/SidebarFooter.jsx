import { FiLogOut, FiSettings } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const SidebarFooter = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const handleLogout = () => {
    localStorage.removeItem("user");
    // window.location.href = "/login";
    navigate("/login");
  };
  return (
    <div className="border-t border-base-300 p-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="avatar placeholder">
          <div className="bg-primary text-primary-content rounded-full w-10">
            <span>{user?.username?.charAt(0).toUpperCase() || "U"}</span>
          </div>
        </div>
        <div>
          <p className="font-semibold">{user?.username || "Guest"}</p>

          <p className="text-xs text-base-content/60">Online</p>
        </div>
      </div>
      <button className="btn btn-ghost w-full justify-start">
        <FiSettings />
        Settings
      </button>{" "}
      <button className="btn btn-error w-full mt-2" onClick={handleLogout}>
        <FiLogOut />
        Logout
      </button>
    </div>
  );
};
export default SidebarFooter;
