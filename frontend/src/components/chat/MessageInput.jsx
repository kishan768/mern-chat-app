import { IoSend } from "react-icons/io5";
import { useState } from "react";
import { useSocket } from "../../context/SocketContext";
const MessageInput = ({ onSend, selectedUser }) => {
  const [message, setMessage] = useState("");
  const { socket } = useSocket();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSend(message);
    setMessage("");
  };
  return (
    <form className="border-t border-base-300 p-4" onSubmit={handleSubmit}>
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Type a message..."
          className="input input-bordered flex-1"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            socket.emit("typing", {
              receiverId: selectedUser._id,
            });
          }}
        />
        <button className="btn btn-primary btn-circle" type="submit">
          <IoSend size={18} />
        </button>
      </div>
    </form>
  );
};
export default MessageInput;
