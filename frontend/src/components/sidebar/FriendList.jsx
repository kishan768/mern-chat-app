import Friend from "./Friend";
// import useGetConversations from "../../hooks/useGetConversations";
import { FaUserFriends } from "react-icons/fa";
import { useAuthContext } from "../../context/AuthContext";
import { useFriendContext } from "../../context/FriendContext";

const FriendList = () => {
  // const { allUser: conversation } = useGetConversations();

  const { friends, pendingRequest, friendLoading, pendingFriendLoading } =
    useFriendContext();
  const { setRightWindow, rightWindow } = useAuthContext();
  const handleRequestClick = () => {
    if (rightWindow) {
      setRightWindow("");
    } else {
      setRightWindow("friend-request");
    }
  };
  // console.log(pendingRequest?.length);
  return (
    <div className="flex flex-col overflow-auto min-h-48 bg-gray-900 p-4 rounded-lg shadow-lg">
      <button
        onClick={handleRequestClick}
        // disabled={pendingRequest?.length}
        className="relative w-10 h-10 cursor-pointer flex items-center justify-center"
      >
        {/* Friend Icon */}
        <FaUserFriends className="text-white text-2xl" />

        {/* Badge */}
        {pendingRequest?.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
            {pendingRequest.length}
          </span>
        )}
      </button>

      <label className="text-xl text-white text-center mb-4 font-semibold">
        Friends
      </label>
      {friends?.friends?.length > 0 ? (
        friends?.friends?.map((friend, idx) => {
          return <Friend key={idx} friend={friend} />;
        })
      ) : (
        <div className="flex gap-2 items-center mt-5 justify-center text-white bg-sky-500 rounded-lg p-2 py-1 cursor-pointer">
          No friends
        </div>
      )}

      {friendLoading ||
        (pendingFriendLoading && (
          <div className="flex justify-center mt-4">
            <span className="loading loading-spinner text-white"></span>
          </div>
        ))}
    </div>
  );
};

export default FriendList;
