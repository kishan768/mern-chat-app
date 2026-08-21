import { useLoaderData } from "react-router-dom";
import EmptyState from "../EmptyState";
import UserCard from "./UserCard";
import { FaUsers, FaUserPlus } from "react-icons/fa";
import { customFetch } from "../../utils/Utils";
import toast from "react-hot-toast";
const UserList = () => {
  const { users } = useLoaderData();
  // console.log(friends);
  if (users.length < 1) {
    return (
      <EmptyState
        icon={<FaUsers />}
        title="No friends yes"
        subtitle="Start adding friends to begin chatting"
      />
    );
  }
  const handleAddFriend = async (userId) => {
    // console.log("Add Friend:", userId);
    try {
      await customFetch.post("/users/friends/request", {
        receiver: userId,
      });
      toast.success("Sent friend request");
    } catch (err) {
      toast.error(err.response?.data?.msg || "something went wrong");
    }
  };

  return (
    <div className="space-y-2">
      {users.map((user) => {
        return (
          <UserCard
            profilePic={user.profilePic}
            userId={user._id}
            key={user._id}
            fullName={user.fullName}
            status={user.status}
          >
            {user.status === "Request Sent" ? (
              <button className="btn btn-sm btn-outline btn-disabled ">
                pending
              </button>
            ) : (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => handleAddFriend(user._id)}
              >
                <FaUserPlus />
                Add
              </button>
            )}
          </UserCard>
        );
      })}
    </div>
  );
};
export default UserList;
