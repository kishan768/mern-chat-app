import EmptyState from "../EmptyState";
import UserCard from "./UserCard";
import { FaUsers, FaUserPlus } from "react-icons/fa";
import { customFetch } from "../../utils/Utils";
import toast from "react-hot-toast";
import { useLoaderData } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { loader } from "../../pages/home/Home";
const UserList = () => {
  const { users: initialUsers, hasMoreUsers } = useLoaderData();
  const [users, setUsers] = useState(initialUsers);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(hasMoreUsers);
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef(null);
  // console.log(loaderRef.current);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];

      if (entry.isIntersecting) {
        loadMoreUsers();
      }
    });

    const currentLoader = loaderRef.current;

    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => observer.disconnect();
  }, [hasMore, loading, page]);

  const loadMoreUsers = async () => {
    if (loading || !hasMore) return;
    try {
      setLoading(true);
      const nextPage = page + 1;
      const response = await customFetch.get(
        `/users?page=${nextPage}&limit=20`,
      );
      const { users: newUsers, hasMore: moreUsers } = response.data;
      setUsers((prev) => [...prev, ...newUsers]);
      setLoading(false);
      setPage(nextPage);
      setHasMore(moreUsers);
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
          {/* <span className="loading loading-spinner loading-sm" /> */}
        </div>
      )}
    </div>
  );
};
export default UserList;
