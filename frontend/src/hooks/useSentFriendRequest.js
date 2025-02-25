import { useState } from "react";
import toast from "react-hot-toast";

const useSentFriendRequest = () => {
  const [loading, setLoading] = useState();
  const sendFriendRequest = async (senderId, receiverId) => {
    setLoading(true);
    try {
      const res = await fetch("/api/users/friends/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ senderId, receiverId }),
      });
      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }
      toast.success(data.message);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  return { sendFriendRequest, loading };
};

export default useSentFriendRequest;
