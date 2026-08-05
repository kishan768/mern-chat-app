import { useEffect, useRef, useState } from "react";
import { MessageList, ChatHeader, EmptyChat, MessageInput } from "../chat";
import { customFetch } from "../../utils/Utils";
import { useSocket } from "../../context/SocketContext";

const ChatWindow = ({ selectedUser, setUnreadMessages }) => {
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
        socket.emit("markMessagesAsSeen", {
          senderId: newMessage.senderId,
        });
      } else {
        setUnreadMessages((prev) => ({
          ...prev,
          [newMessage.senderId]: (prev[newMessage.senderId] || 0) + 1,
        }));
      }
    };
    const handleTyping = ({ senderId }) => {
      if (senderId !== selectedUser?._id) return;
      setIsTyping(true);
      clearTimeout(typingTimeout.current);

      typingTimeout.current = setTimeout(() => {
        setIsTyping(false);
      }, 1000);
    };
    const handleMessagesSeen = () => {
      setMessages((prev) =>
        prev.map((msg) => {
          // if (msg.senderId === selectedUser?._id) {
          return {
            ...msg,
            seen: true,
          };
          // }
        }),
      );
    };
    socket.on("messagesSeen", handleMessagesSeen);
    socket.on("typing", handleTyping);
    socket.on("newMessage", handleNewMessage); // create handleNewmessage controller bcz we also need to use in off method.
    return () => {
      socket.off("newMessage", handleNewMessage);
      socket.off("typing", handleTyping);
      socket.off("messagesSeen", handleMessagesSeen);
    };
  }, [socket, selectedUser]);

  useEffect(() => {
    if (!socket || !selectedUser) return;
    socket.emit("markMessagesAsSeen", {
      senderId: selectedUser._id,
    });
  }, [socket, selectedUser]);
  //render for get notify message seen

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
