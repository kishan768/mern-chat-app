import FriendRequest from "../../components/friend-request/FriendRequest";
import MessageContainer from "../../components/messages/MessageContainer";
import Sidebar from "../../components/sidebar/Sidebar";
import { useAuthContext } from "../../context/AuthContext";

const Home = () => {
  const { rightWindow } = useAuthContext();

  return (
    <div className=" flex sm:h-[450px] md:h-[550px] rounded-lg overflow-hidden bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0">
      <Sidebar />
      {rightWindow === "friend-request" ? (
        <FriendRequest />
      ) : (
        <MessageContainer />
      )}
    </div>
  );
};

export default Home;
