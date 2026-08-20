// import { FaUserCircle } from "react-icons/fa";
import { useSocket } from "../../context/SocketContext";
const UserCard = ({
  username,
  onCardClick,
  children,
  userId,
  lastMessage,
  unreacdCount,
}) => {
  const { onlineUsers } = useSocket();
  const isOnline = onlineUsers?.includes(String(userId));
  return (
    <div
      onClick={onCardClick}
      className="flex items-center justify-between p-3 rounded-xl hover:bg-base-300 cursor-pointer transition-all"
    >
      {/* left side  */}
      <div className="flex items-center gap-3">
        <div className="avatar ">
          <div className="bg-primary text-primary-content rounded-full w-12">
            <span className="text-lg">{username?.charAt(0).toUpperCase()}</span>
          </div>
        </div>
        <div>
          <h3 className="font-semibold flex items-center gap-2 mt-1">
            {username}
            <span
              className={`w-2 h-2 rounded-full ${
                isOnline ? "bg-green-500" : "bg-gray-400"
              }`}
            ></span>
            {unreacdCount > 0 && (
              <div className="badge badge-primary badge-sm">{unreacdCount}</div>
            )}
          </h3>
          {/* showing last message  */}
          <div className="flex items-center gap-2 mt-1">
            <p className="text-sm text-base-content/60 truncate">
              {lastMessage || "Start chatting"}
            </p>
          </div>
          {/* <div className="flex items-center gap-2 mt-1">
            <span
              className={`w-2 h-2 rounded-full ${
                isOnline ? "bg-green-500" : "bg-gray-400"
              }`}
            ></span>
            <p className="text-xs text-base-content/70">
              {isOnline ? "online" : "offline"}
            </p>
          </div> */}
        </div>
      </div>
      {/* right side  */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center gap-2"
      >
        {children}
      </div>
    </div>
  );
};
export default UserCard;
