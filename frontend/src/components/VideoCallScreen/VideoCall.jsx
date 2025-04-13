import { useRef, useState, useEffect } from "react";
import { useSocketContext } from "../../context/SocketContext";
import { useAuthContext } from "../../context/AuthContext";
import Peer from "peerjs";
import { useRightWindowContext } from "../../context/RightWindowContext";
import toast from "react-hot-toast";
const VideoCall = ({ id: friendId }) => {
  const { socket } = useSocketContext();
  const { authUser } = useAuthContext();
  const [peerId, setPeerId] = useState(""); //my / caller peer id
  const [friendPeerId, setFriendPeerId] = useState("");
  const [incomingCall, setIncomingCall] = useState(false);
  const [stream, setStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [callObject, setCallObject] = useState(null); // Store PeerJS call object
  const [callerId, setCallerId] = useState("");
  const { startVideoCall, setStartVideoCall } = useRightWindowContext();
  const peerInstance = useRef(null);
  const myVideoRef = useRef();
  const remoteVideoRef = useRef();

  useEffect(() => {
    // Initialize PeerJS
    const peer = new Peer();

    peer.on("open", (id) => {
      setPeerId(id);
      // console.log("My Peer ID:", id);
      socket?.emit("register-peer", id); // Inform the backend about our Peer ID
    });

    // listen for  incoming call
    peer.on("call", (call) => {
      console.log("listen for incomming call", call.peer);
      setIncomingCall(true);
      setCallerId(call.peer);
      setCallObject(call); // Store the call object to answer later
    });

    // Handle incoming call notification from socket
    socket?.on("incoming-call", ({ fromUserId, fromPeerId }) => {
      console.log(`Incoming call from ${fromUserId}`);
      setIncomingCall(true);
      setCallerId(fromUserId);
      setFriendPeerId(fromPeerId); // Store caller's Peer ID
    });

    // Handle call rejection notification
    socket?.on("call-rejected", ({ toUserId }) => {
      alert(`User ${toUserId} rejected your call.`);
      setIncomingCall(false);
    });

    socket?.on("call-end", () => {
      console.log("in end call effect");
      // Clean up the same as local end
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
        setStream(null);
      }
      if (remoteStream) {
        remoteStream.getTracks().forEach((track) => track.stop());
        setRemoteStream(null);
      }
      if (callObject) {
        callObject.close();
        setCallObject(null);
      }

      toast.success("Call ended by other user");
      setStartVideoCall({ call: false, id: "" });
    });

    peerInstance.current = peer;

    return () => {
      peer.disconnect();
      socket.off("incoming-call");
      socket.off("call-rejected");
      socket.off("end-call");
      socket.disconnect();
    };
  }, [socket]);
  // If accepted, answer the call

  const acceptCall = () => {
    if (!callObject) return;
    setIncomingCall(false);
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((userStream) => {
        setStream(userStream);
        myVideoRef.current.srcObject = userStream;

        callObject.answer(userStream); //answer the call
        callObject.on("stream", (remoteStream) => {
          setRemoteStream(remoteStream);
          remoteVideoRef.current.srcObject = remoteStream;
        });
      });
  };

  // If rejected, notify the caller
  const rejectCall = () => {
    setIncomingCall(false);
    socket?.emit("reject-call", {
      toUserId: socket?.id,
      fromUserId: callerId,
    });
    setStartVideoCall({ call: false, id: "" });
  };
  // navigator.mediaDevices;

  const handleEndCall = () => {
    // Stop all tracks from local stream
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    // Stop all tracks from remote stream
    if (remoteStream) {
      remoteStream.getTracks().forEach((track) => track.stop());
      setRemoteStream(null);
    }

    // Close PeerJS call
    if (callObject) {
      callObject.close();
      setCallObject(null);
    }
    // Notify friend that the call has ended
    socket?.emit("end-call", {
      toUserId: friendId, // Or callerId, depending on who you're connected with
    });

    setStartVideoCall({ call: false, id: "" });
  };

  const callFriend = () => {
    if (!friendId) return alert("No friend ID provided!");

    // ✅ Request the friend's Peer ID from the backend
    socket.emit("request-peer-id", { toUserId: friendId }, (response) => {
      if (!response.peerId) {
        return toast.error("Friend is offline or unavailable!");
      }

      const friendPeerId = response.peerId; // ✅ Now we have the correct Peer ID
      console.log("friends peer id", friendPeerId);

      // ✅ Now we can start the call
      navigator.mediaDevices
        .getUserMedia({ video: true, audio: true })
        .then((userStream) => {
          setStream(userStream);
          myVideoRef.current.srcObject = userStream;

          const call = peerInstance.current.call(friendPeerId, userStream); // ✅ Now it's correctly set!

          call.on("stream", (remoteStream) => {
            setRemoteStream(remoteStream);
            remoteVideoRef.current.srcObject = remoteStream;
          });
        });
    });
  };
  // console.log("remote stream ", remoteStream);

  return (
    <div className="text-center mt-5 me-1 ">
      {/* {friendPeerId && toast.success("Friend Available to Call")} */}
      <div>
        {/* <h1 className="text-black">Me</h1> */}
        {/* <hr /> */}
        <video
          ref={myVideoRef}
          autoPlay
          playsInline
          // className="h-52 "
          style={{ width: "300px" }}
        />
        {/* <h1 className="text-black">Friend</h1> */}
        <hr />
        <video
          ref={remoteVideoRef}
          // className="h-52 "
          autoPlay
          playsInline
          style={{ width: "300px" }}
        />
      </div>
      {stream && remoteStream ? (
        <button className={`btn btn-primary mt-3 `} onClick={handleEndCall}>
          Call End
        </button>
      ) : (
        <button className={`btn btn-primary mt-3 `} onClick={callFriend}>
          Call Friend
        </button>
      )}
      {incomingCall && (
        <div
          style={{
            background: "lightgray",
            padding: "10px",

            width: "300px",
          }}
        >
          <h3>Incoming Call from {callerId}</h3>
          <button className="btn btn-success" onClick={acceptCall}>
            Accept
          </button>
          <button className="btn btn-warning" onClick={rejectCall}>
            Reject
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoCall;
