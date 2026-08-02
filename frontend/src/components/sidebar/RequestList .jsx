import { FaCheck, FaTimes, FaUserClock } from "react-icons/fa";
import UserCard from "./UserCard";
import EmptyState from "../EmptyState";
import { useLoaderData } from "react-router-dom";

const RequestList = () => {
  const { requests } = useLoaderData();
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
  const handleAccept = (username) => {
    console.log("Accepted:", username);
  };

  const handleReject = (username) => {
    console.log("Rejected:", username);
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
