import { useLoaderData } from "react-router-dom";
import EmptyState from "../EmptyState";
import UserCard from "./UserCard";
import { FaUsers, FaUserPlus } from "react-icons/fa";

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
  const handleAddFriend = (username) => {
    console.log("Add Friend:", username);
  };

  return (
    <div className="space-y-2">
      {users.map((user) => {
        return (
          <UserCard
            userId={user._id}
            key={user._id}
            username={user.username}
            status={user.status}
          >
            {user.status === "Request Sent" ? (
              <button className="btn btn-sm btn-outline btn-disabled ">
                pending
              </button>
            ) : (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => handleAddFriend(user.username)}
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
