// Sidebar.js

import { useRef } from "react";

const Test = () => {
  const videoRef = useRef();
  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    console.log("stream", stream);
    videoRef.current.srcObject = stream;
    console.log("videoref", videoRef.current);
  };
  return (
    <div className=" bg-gray-900 ">
      <h2>Camera Stream</h2>
      <video ref={videoRef} autoPlay></video>
      <button type="button" className="btn btn-secondary" onClick={startCamera}>
        Start Camera
      </button>
    </div>
  );
};

export default Test;
