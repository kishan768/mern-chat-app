import { FiLogOut, FiSettings } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const SidebarFooter = () => {
  const navigate = useNavigate();
  const { authUser, logoutUser } = useAuth();
  // const user = JSON.parse(localStorage.getItem("user"));
  const handleLogout = () => {
    // localStorage.removeItem("user");
    // window.location.href = "/login";
    logoutUser();
    navigate("/login");
  };
  return (
    <div className="border-t border-base-300 p-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="avatar placeholder">
          <div className="bg-primary text-primary-content rounded-full w-10">
            <span>{authUser?.username?.charAt(0).toUpperCase() || "U"}</span>
          </div>
        </div>
        <div>
          <p className="font-semibold">{authUser?.fullName || "Guest"}</p>

          <p className="text-xs text-success">Online</p>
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
