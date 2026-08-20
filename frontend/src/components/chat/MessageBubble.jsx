import { useAuth } from "../../context/AuthContext";
import { formatTime } from "../../utils/extractTime";

const MessageBubble = ({ message }) => {
  // console.log(getCurrentUser);
  const { authUser: getCurrentUser } = useAuth();
  // const getCurrentUser = JSON.parse(localStorage.getItem("user"));
  const isSender = message.senderId === getCurrentUser?._id;

  return (
    <div className={`chat min-w-0 ${isSender ? "chat-end" : "chat-start"}`}>
      {/* {!isSender && (
        <div className="chat-image">
          <Avatar alt={message.username} size="xs" />
        </div> 
      )} */}

      <div className="chat-bubble min-w-0 max-w-full wrap-break-word">
        {message.message}
      </div>
      <div className="chat-footer opacity-60 text-xs">
        {formatTime(message.createdAt)}
        {isSender && (
          <span className="ml-2">
            {message.seen ? (
              <span className="text-success">✓✓</span>
            ) : (
              <span className="text-success">✓</span>
            )}
          </span>
        )}
      </div>
    </div>
  );
};
export default MessageBubble;
