import useConversation from "../../zustand/useConversation";
import { useSocketContext } from "../../context/SocketContext";

const Friend = ({ friend }) => {
  const { selectedConversation, setSelectedConversation } = useConversation();

  const { onlineUsers } = useSocketContext();

  const isOnline = onlineUsers.includes(friend._id);
  const isSelected = selectedConversation?._id === friend._id;
  // console.log(friend._id);
  return (
    <>
      <div
        className={`flex gap-2 items-center mt-5 hover:bg-sky-500 rounded-lg p-2 py-1 cursor-pointer 
    ${isSelected ? "bg-sky-500" : ""}}
        `}
        onClick={() => setSelectedConversation(friend)}
      >
        <div className={` avatar ${isOnline ? "online" : ""} `}>
          <div className="w-12 rounded-full overflow-hidden">
            <img
              src={friend.profilePic}
              alt="user avatar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col flex-1 ">
          <div className="flex justify-between items-center">
            <p className="font-bold text-gray-200">{friend.fullName}</p>
            <span className=" text-xl ">😍</span>
          </div>
        </div>
      </div>
      {/* {!lastIdx && <div className="divider my-0 py-0 h-1" />} */}
    </>
  );
};

export default Friend;
