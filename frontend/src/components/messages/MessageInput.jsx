import { useState } from "react";
import { BsSend } from "react-icons/bs";
import useSendMessage from "../../hooks/useSendMessage";

function MessageInput() {
  const [message, setMessage] = useState("");
  const { loading, sendMessage } = useSendMessage();
  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log("Message sent");
    if (!message) return;
    await sendMessage(message);
    setMessage("");
  };
  return (
    <form className="px-4 my-3" onSubmit={handleSubmit}>
      <div className=" w-full relative">
        <input
          type="text"
          className=" border w-full text-sm rounded-lg p-2.5 bg-gray-700 border-gray-700 text-white"
          name=""
          id=""
          placeholder="Sent a message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          type="submit"
          className="absolute inset-y-0  end-0 flex items-center pe-3"
        >
          {loading ? (
            <div className="loading-spinner loading "></div>
          ) : (
            <BsSend />
          )}
        </button>
      </div>
    </form>
  );
}

export default MessageInput;
