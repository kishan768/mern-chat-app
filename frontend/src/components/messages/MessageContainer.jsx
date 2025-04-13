import { TiMessage } from "react-icons/ti";
import MessageInput from "./MessageInput";
import Messages from "./Messages";
import useConversation from "../../zustand/useConversation";
import { useEffect } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { IoIosCall } from "react-icons/io";
import { useRightWindowContext } from "../../context/RightWindowContext";

const MessageContainer = () => {
  const { selectedConversation, setSelectedConversation } = useConversation();
  const { setStartVideoCall } = useRightWindowContext();
  useEffect(() => {
    // cleanup function (unmount)
    return () => {
      setSelectedConversation(null);
    };
  }, [setSelectedConversation]);
  return (
    <div className="md:min-w-[450px] flex flex-col">
      {/* header  */}
      {!selectedConversation ? (
        <NoChatSelected />
      ) : (
        <>
          <div className="flex justify-between bg-slate-500 px-4 py-3 mb-2">
            <div>
              <span className=" label-text ">To : </span>
              <span className="text-gray-900 font-bold ">
                {selectedConversation.fullName}
              </span>
            </div>
            <div className="flex cursor-pointer gap-3">
              <IoIosCall
                className="text-2xl"
                onClick={() =>
                  setStartVideoCall({
                    call: true,
                    id: selectedConversation._id,
                  })
                }
              />
            </div>
          </div>
          <Messages />
          <MessageInput />
        </>
      )}
    </div>
  );
};

export default MessageContainer;

const NoChatSelected = () => {
  const { authUser } = useAuthContext();
  return (
    <div className=" flex items-center justify-center h-full w-full">
      <div className=" px-4 text-center sm:text-lg md:text-xl text-gray-200 font-semibold flex flex-col items-center gap-2">
        <p>Welcome 🫲 {authUser.fullName}</p>
        <p>Select a chat to start messaging </p>
        <TiMessage className=" text-3xl md:text-6xl text-center" />
      </div>
    </div>
  );
};
