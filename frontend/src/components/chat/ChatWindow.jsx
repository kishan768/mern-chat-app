import { useEffect, useRef, useState } from "react";
import { MessageList, ChatHeader, EmptyChat, MessageInput } from "../chat";
import { customFetch } from "../../utils/Utils";
import { useSocket } from "../../context/SocketContext";

const ChatWindow = ({ selectedUser }) => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const { socket } = useSocket();
  const typingTimeout = useRef();
  useEffect(() => {
    if (!selectedUser) return;

    const getMessage = async () => {
      const { data } = await customFetch.get(`/messages/${selectedUser._id}`);
      // console.log(data);
      setMessages(data);
    };
    getMessage();
  }, [selectedUser]);
  // render for realtime messaging
  useEffect(() => {
    if (!socket && !selectedUser) return;

    const handleNewMessage = (newMessage) => {
      if (newMessage.senderId === selectedUser?._id) {
        setMessages((prev) => [...prev, newMessage]);
      }
    };
    socket.on("newMessage", handleNewMessage); // create handleNewmessage controller bcz we also need to use in off method.
    return () => socket.off("newMessage", handleNewMessage);
  }, [socket, selectedUser]);
  // render for real time typing
  useEffect(() => {
    if (!socket) return;
    const handleTyping = ({ senderId }) => {
      if (senderId !== selectedUser?._id) return;
      setIsTyping(true);
      clearTimeout(typingTimeout.current);

      typingTimeout.current = setTimeout(() => {
        setIsTyping(false);
      }, 1000);
    };
    socket.on("typing", handleTyping);
    return () => socket.off("typing", handleTyping);
  }, [socket, selectedUser]);
  const handleSend = async (text) => {
    const { data } = await customFetch.post(
      `/messages/send/${selectedUser._id}`,
      { message: text },
    );
    // console.log(data);
    setMessages((prev) => [...prev, data]);
  };
  if (!selectedUser) {
    return (
      <div className="flex-1 bg-base-200">
        <EmptyChat />
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col h-screen bg-base-100">
      <ChatHeader selectedUser={selectedUser} isTyping={isTyping} />
      <MessageList messages={messages} />
      <MessageInput onSend={handleSend} selectedUser={selectedUser} />
    </div>
  );
};
export default ChatWindow;
