import FriendRequest from "../../components/friend-request/FriendRequest";
import MessageContainer from "../../components/messages/MessageContainer";
import Sidebar from "../../components/sidebar/Sidebar";
import VideoCall from "../../components/VideoCallScreen/VideoCall";
import { useAuthContext } from "../../context/AuthContext";
import { useRightWindowContext } from "../../context/RightWindowContext";

const Home = () => {
  const { rightWindow } = useAuthContext();
  const { startVideoCall } = useRightWindowContext();

  return (
    <div className=" flex sm:h-[450px] md:h-[550px] rounded-lg overflow-hidden bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0">
      {/* <Sidebar /> */}
      {startVideoCall.call ? <VideoCall id={startVideoCall.id} /> : <Sidebar />}
      {rightWindow === "friend-request" ? (
        <FriendRequest />
      ) : (
        <MessageContainer />
      )}
    </div>
  );
};

export default Home;
