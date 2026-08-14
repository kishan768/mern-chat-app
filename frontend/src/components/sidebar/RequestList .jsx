import { FaCheck, FaTimes, FaUserClock } from "react-icons/fa";
import UserCard from "./UserCard";
import EmptyState from "../EmptyState";
import { useLoaderData, useRevalidator } from "react-router-dom";
import { customFetch } from "../../utils/Utils";
import toast from "react-hot-toast";

const RequestList = () => {
  const { requests } = useLoaderData();
  const revalidator = useRevalidator();
  //   console.log(requests);
  if (requests.length < 1) {
    return (
      <EmptyState
        icon={<FaUserClock />}
        title="No Friend Requests"
        subtitle="You're all caught up!"
      />
    );
  }
  const handleAccept = async (requestId) => {
    // console.log(requestId);
    try {
      await customFetch.post(`/users/friends/accept/${requestId}`);
      toast.success("Friend request accepted!");
      // run home loader again
      revalidator.revalidate();
    } catch (error) {
      toast.error(error.response?.data?.msg);
    }
  };

  const handleReject = async (requestId) => {
    try {
      await customFetch.post(`/users/friends/decline/${requestId}`);
      toast.error("Friend request rejected!");
      // run home loader again
      revalidator.revalidate();
    } catch (error) {
      toast.error(error.response?.data?.msg);
    }
  };
  return (
    <div className="space-y-2">
      {requests.map((request) => {
        return (
          <UserCard
            userId={request._id}
            key={request.id}
            username={request.sender.username}
            status={request.status} // need to implement
          >
            <button
              className="btn btn-success btn-sm"
              onClick={() => handleAccept(request._id)}
            >
              <FaCheck />
            </button>
            <button
              className="btn btn-error btn-sm"
              onClick={() => handleReject(request._id)}
            >
              <FaTimes />
            </button>
          </UserCard>
        );
      })}
    </div>
  );
};
export default RequestList;
