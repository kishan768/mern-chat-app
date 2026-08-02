import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

const MessageList = ({ messages }) => {
  const containerRef = useRef(null);
  // console.log(containerRef.current.scrollHeight);
  useEffect(() => {
    containerRef.current?.scrollTo({
      top: containerRef.current.scrollHeight, // total hight of the div that refer containerRef
      // top: 300,
      behavior: "smooth",
    });
  }, [messages]);
  return (
    <div ref={containerRef} className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.map((message) => {
        return <MessageBubble key={message._id} message={message} />;
      })}
    </div>
  );
};
export default MessageList;
