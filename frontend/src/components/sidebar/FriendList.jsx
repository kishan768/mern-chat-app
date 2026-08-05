import { useLoaderData } from "react-router-dom";
import UserCard from "./UserCard";
import EmptyState from "../EmptyState";
import { FaUserFriends } from "react-icons/fa";

const FriendList = ({ handleSelectUser, unreadMessages }) => {
  const { friends } = useLoaderData();

  if (friends.length < 1) {
    return (
      <EmptyState
        icon={<FaUserFriends />}
        title="No friends yes"
        subtitle="Start adding friends to begin chatting"
      />
    );
  }
  return (
    <div className="space-y-2">
      {friends.map((friend) => {
        return (
          <UserCard
            userId={friend._id}
            key={friend._id}
            username={friend.username}
            status={friend.status} // need to implement
            onCardClick={() => handleSelectUser(friend)}
            lastMessage={friend.lastMessage}
            unreacdCount={unreadMessages[friend._id] || 0}
          />
        );
      })}
    </div>
  );
};
export default FriendList;
