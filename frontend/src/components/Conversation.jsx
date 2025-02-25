import { useAuthContext } from "../context/AuthContext";
import useSentFriendRequest from "../hooks/useSentFriendRequest";
import { useState } from "react";

const Conversation = ({ user, emoji, lastIdx }) => {
  const [friendRequest, setFriendRequest] = useState(false);

  const { authUser } = useAuthContext();
  const { sendFriendRequest } = useSentFriendRequest();

  async function handleFriendRequest() {
    await sendFriendRequest(authUser._id, user._id);
    setFriendRequest(false);
  }

  return (
    <>
      <div
        className={`flex gap-2 items-center p-2 py-1 rounded-lg cursor-pointer hover:bg-sky-500 } `}
        // onClick={() => setSelectedConversation(conversation)}  this is for open chat between selected conversation
        onClick={() => setFriendRequest((friendRequest) => !friendRequest)}
      >
        <div className={` avatar`}>
          <div className="w-12 h-12 overflow-hidden rounded-full">
            <img
              src={user.profilePic}
              alt="user avatar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col flex-1 ">
          <div className="flex gap-3 justify-between items-center">
            <p className="font-bold text-gray-200">{user.fullName}</p>
            <span className=" text-xl ">{emoji}</span>
          </div>
        </div>
      </div>

      {friendRequest && (
        <div>
          <button
            onClick={handleFriendRequest}
            className="btn btn-primary btn-accent w-full my-2"
          >
            <span>friend request</span>
          </button>
        </div>
      )}
      {!lastIdx && <div className="divider my-0 py-0 h-1 bg-gray-600" />}
    </>
  );
};

export default Conversation;
