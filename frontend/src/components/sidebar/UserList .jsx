import EmptyState from "../EmptyState";
import UserCard from "./UserCard";
import { FaUsers, FaUserPlus } from "react-icons/fa";
import { customFetch } from "../../utils/Utils";
import toast from "react-hot-toast";
import { useLoaderData } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
const UserList = () => {
  const { users: initialUsers, hasMoreUsers, nextCursor } = useLoaderData();
  const [users, setUsers] = useState(initialUsers);
  const [hasMore, setHasMore] = useState(hasMoreUsers);
  const [next, setNext] = useState(nextCursor);
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef(null);
  useEffect(() => {
    //3rd part   Create a watcher
    const observer = new IntersectionObserver((entries) => {
      // Get the watched element's information
      const entry = entries[0];
      //  If loader is visible
      if (entry.isIntersecting && hasMore && !loading) {
        loadMoreUsers();
      }
    });
    // 1st part   // Get loader DOM element
    const currentLoader = loaderRef.current;
    // console.log(currentLoader);
    if (currentLoader) {
      // Start watching it 2nd part
      observer.observe(currentLoader);
    }

    return () => observer.disconnect();
  }, [hasMore, loading]);

  const loadMoreUsers = async () => {
    if (loading || !hasMore) return;
    try {
      setLoading(true);
      const response = await customFetch.get(`/users?cursor=${next}`);
      const { users: newUsers, hasMore, nextCursor } = response.data;
      console.log("hasMore", hasMore);
      setUsers((prev) => [...prev, ...newUsers]);
      setLoading(false);
      setNext(nextCursor);
      setHasMore(hasMore);
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to load more users");
    } finally {
      setLoading(false);
    }
  };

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
      {/* Invisible element used to detect bottom */}
      {hasMore && (
        <div ref={loaderRef} className="flex justify-center py-4">
          {loading && <span className="loading loading-spinner loading-sm" />}
        </div>
      )}
    </div>
  );
};
export default UserList;
