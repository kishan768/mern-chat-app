import { FiPhone, FiMoreVertical } from "react-icons/fi";
import { IoArrowBack } from "react-icons/io5";
import Avatar from "../Avatar";
import { useSocket } from "../../context/SocketContext";
const ChatHeader = ({ selectedUser, isTyping, setSelectedUser }) => {
  const { onlineUsers } = useSocket();
  const isOnline = onlineUsers.includes(String(selectedUser._id));
  return (
    <div className="navbar bg-base-200 border-b border-base-300 px-4">
      {/* mobile back button  */}
      <button
        onClick={() => setSelectedUser(null)}
        className="btn btn-ghost btn-sm btn-circle lg:hidden"
      >
        <IoArrowBack size={22} />
      </button>
      {/* user info  */}
      <div className="flex-1 flex items-center gap-3">
        <Avatar
          src={selectedUser.profilePic}
          alt={selectedUser.username}
          size="lg"
          online={isOnline}
        />
        <div>
          <h2 className="font-semibold">{selectedUser.username}</h2>
          {isTyping ? (
            <p className="text-xs text-success">typing...</p>
          ) : (
            <p className="text-sm text-base-content/60">
              {isOnline ? (
                <span className="text-success">online</span>
              ) : (
                "offline"
              )}
            </p>
          )}
        </div>
      </div>
      {/* action  */}
      {/* pending calling featured  */}
      {/* <button className="btn btn-ghost btn-circle">
        <FiPhone size={20} />
      </button> */}
      <button className="btn btn-ghost btn-circle">
        <FiMoreVertical size={20} />
      </button>
    </div>
  );
};
export default ChatHeader;
