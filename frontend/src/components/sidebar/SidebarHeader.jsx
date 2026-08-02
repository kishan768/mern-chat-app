import { FaComments } from "react-icons/fa";
import Avatar from "../Avatar";
const SidebarHeader = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return (
    <div className="navbar bg-base-300 border-b border-base-200  px-4">
      <div className="flex-1 flex items-center gap-2">
        <FaComments className="text-primary text-2xl" />
        <span className="text-xl font-bold">ChatApp</span>
      </div>

      <Avatar
        src={user?.profilePic || "https://ui-avatars.com/api/?name=User"}
        alt={user.username}
        size="md"
      />
    </div>
  );
};
export default SidebarHeader;
