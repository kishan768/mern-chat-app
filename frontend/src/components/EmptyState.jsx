import { FaUserFriends } from "react-icons/fa";

const EmptyState = ({ icon, title, subtitle }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full py-8 text-center">
      <div className="text-6xl text-base-content/30 mb-4">
        {icon || <FaUserFriends />}
      </div>

      <h2 className="text-xl font-semibold">{title}</h2>

      <p className="text-sm text-base-content/60 mt-2 max-w-xs">{subtitle}</p>
    </div>
  );
};

export default EmptyState;
