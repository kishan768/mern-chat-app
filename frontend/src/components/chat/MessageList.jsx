import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

const MessageList = ({ messages }) => {
  const containerRef = useRef(null);
  // console.log(containerRef.current.scrollHeight);
  useEffect(() => {
    containerRef.current?.scrollIntoView({
      behavior: "smooth",
    });
    // containerRef.current?.scrollTo({
    //   top: containerRef.current.scrollHeight, // total hight of the div that refer containerRef
    //   // top: 300,
    //   behavior: "smooth",
    // });
  }, [messages]);
  return (
    <div
      // ref={containerRef}
      className="flex-1 min-w-0  w-full p-3  overflow-y-auto sm:p-4 space-y-3"
    >
      {messages.map((message) => {
        return (
          <div key={message._id} className="min-w-0 w-full">
            <MessageBubble message={message} />
          </div>
        );
      })}
      <div ref={containerRef} />
    </div>
  );
};
export default MessageList;
