import useGetConversations from "../../hooks/useGetConversations";
import { getRandomEmoji } from "../../utils/emojis";
import Conversation from "../Conversation";

const Conversastions = () => {
  const { loading, allUser } = useGetConversations();
  return (
    <div className="flex flex-col mb-5 overflow-auto bg-gray-900 p-4 rounded-lg shadow-md">
      <label className="text-xl text-white text-center mb-4 font-semibold">
        All Users
      </label>
      {allUser.map((user, idx) => {
        return (
          <Conversation
            key={user._id}
            user={user}
            emoji={getRandomEmoji()}
            lastIdx={idx === allUser.length - 1}
          />
        );
      })}
      {/* {loading ? <span className="loading loading-spinner"></span> : null}   */}
      {loading && (
        <div className="flex justify-center mt-4">
          <span className="loading loading-spinner text-white"></span>
        </div>
      )}
    </div>
  );
};

export default Conversastions;
