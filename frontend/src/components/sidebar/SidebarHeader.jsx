import { FaComments } from "react-icons/fa";
import Avatar from "../Avatar";
import { useNotification } from "../../context/NotificationContext";
import NotificationList from "./NotificationList";
import { useRef } from "react";
import { useAuth } from "../../context/AuthContext";
const SidebarHeader = () => {
  const { authUser } = useAuth();
  const { notifications } = useNotification();
  const notificationRef = useRef(null);
  const openNotifications = () => {
    notificationRef.current?.showModal();
  };
  return (
    <div className="navbar bg-base-300 border-b border-base-200  px-4">
      <div className="flex-1 flex items-center gap-2">
        <FaComments className="text-primary text-2xl" />
        <span className="text-xl font-bold">ChatApp</span>
      </div>
      {/* notification btn  */}
      <div className=" flex items-center justify-between ">
        <button
          className=" btn btn-ghost text-xl hover:cursor-pointer "
          onClick={() => openNotifications()}
        >
          🔔
          {notifications.length > 0 && (
            <span className="badge badge-primary">{notifications.length}</span>
          )}
        </button>
        <NotificationList modalRef={notificationRef} />
        <Avatar
          src={authUser?.profilePic || "https://ui-avatars.com/api/?name=User"}
          alt={authUser?.username}
          size="md"
        />
      </div>
    </div>
  );
};
export default SidebarHeader;
