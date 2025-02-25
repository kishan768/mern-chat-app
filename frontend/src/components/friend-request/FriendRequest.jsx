import { useState } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { useFriendContext } from "../../context/FriendContext";

const FriendRequest = () => {
  const [isOnline, setIsOnline] = useState(false);
  const { setRightWindow } = useAuthContext();
  const {
    acceptFriendRequest,
    declineFriendRequest,
    pendingRequest,
    pendingFriendLoading,
  } = useFriendContext();

  const handleAccept = (id) => {
    acceptFriendRequest(id);
    setRightWindow("");
  };
  const handleDecline = (id) => {
    declineFriendRequest(id);
    setRightWindow("");
  };

  return (
    <div className="flex flex-col md:min-w-[450px] overflow-auto min-h-48  p-4 rounded-lg shadow-lg">
      <label className="text-xl text-white text-center mb-4 font-semibold">
        Friends Request
      </label>

      {/* use map to show every friend req */}
      {pendingRequest?.length !== 0 &&
        pendingRequest?.map((req, i) => {
          return (
            <div key={i}>
              <div
                className={`flex gap-2 items-center mt-5 bg-slate-800 rounded-lg p-2 py-1} `}
                //  onClick={() => setSelectedConversation(conversation)}
              >
                <div className={` avatar ${isOnline ? "online" : ""} `}>
                  <div className="w-12 rounded-full overflow-hidden">
                    <img
                      src="https://avatar.iran.liara.run/public"
                      alt="user avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-col flex-1 ">
                  <div className="flex justify-between items-center">
                    <p className="font-bold text-gray-200">
                      {req.sender.username}
                    </p>

                    <div className="flex gap-2 items-center">
                      <button
                        className="btn bg-sky-500 text-white"
                        onClick={() => handleAccept(req._id)}
                      >
                        accept
                      </button>
                      <button
                        className="btn bg-sky-500 text-white"
                        onClick={() => handleDecline(req._id)}
                      >
                        reject
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

      {pendingFriendLoading && (
        <div className="flex justify-center mt-4">
          <span className="loading loading-spinner text-white"></span>
        </div>
      )}
    </div>
  );
};

export default FriendRequest;
