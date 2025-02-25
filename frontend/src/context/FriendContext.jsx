import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const FriendContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useFriendContext = () => {
  return useContext(FriendContext);
};

export const FriendContextProvider = ({ children }) => {
  const [friends, setFriends] = useState([]); // accepted friend
  const [pendingRequest, setPendingRequest] = useState([]); //store pending request
  const [friendLoading, setFriendLoading] = useState(false);
  const [pendingFriendLoading, setPendingFriendLoading] = useState(false);
  //fetch friend list
  const fetchFriend = async () => {
    setFriendLoading(true);
    try {
      const res = await fetch("/api/users/friends");
      const data = await res.json();
      setFriends(data[0]);
      setFriendLoading(false);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setFriendLoading(false);
    }
  };

  //fetch pending friend request
  const fetchPendingFriend = async () => {
    setPendingFriendLoading(true);
    try {
      const res = await fetch("/api/users/friends/request");
      const data = await res.json();
      setPendingRequest(data.requests);
      setPendingFriendLoading(false);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setPendingFriendLoading(false);
    }
  };

  const acceptFriendRequest = async (reqId) => {
    try {
      // Optimistically remove request from pending list
      setPendingRequest(pendingRequest.filter((req) => req._id !== reqId));

      const res = await fetch(`/api/users/friends/accept/${reqId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      //refresh friend list
      fetchFriend();
      toast.success(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };
  const declineFriendRequest = async (reqId) => {
    try {
      // Optimistically remove request from pending list
      setPendingRequest(pendingRequest.filter((req) => req._id !== reqId));
      const res = await fetch(`/api/users/friends/decline/${reqId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      //   refresh friend list
      fetchFriend();
      toast.success(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };
  //   console.log(
  //     "after accept of decline behaior of pending request",
  //     pendingRequest
  //   );
  useEffect(() => {
    fetchFriend();
    fetchPendingFriend();
  }, []);

  return (
    <FriendContext.Provider
      value={{
        friends,
        pendingRequest,
        friendLoading,
        pendingFriendLoading,
        acceptFriendRequest,
        declineFriendRequest,
      }}
    >
      {children}
    </FriendContext.Provider>
  );
};
