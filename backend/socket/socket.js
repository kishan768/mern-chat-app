import { Server } from "socket.io";
import http from "http";

import express from "express";
// import { PeerServer } from "peer";
import Message from "../models/message.model.js";

const app = express();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["https://chat-app-mern-1.vercel.app"],
    methods: ["GET", "POST", "PATCH", "DELETE"],
    credentials: true,
  },
});

//creating a peerJs server

// const peerServer = PeerServer({ port: 9000, path: "/" });

export const getReceiverSocketId = (receiverId) => {
  return userSocketMp[receiverId];
};

const userSocketMp = {}; //{userId:socketId}
const peers = {}; // Store peer IDs mapped to socket IDs

io.on("connection", (socket) => {
  //use peerjs
  // socket.on("register-peer", (peerId) => {
  //   peers[socket.id] = peerId;
  //   console.log("Registered peer:", peerId);
  // });

  // send call request
  // socket.on("call-user", ({ fromUserId, toUserId }) => {
  //   const toSocketId = userSocketMp[toUserId]; // Get friend's socket ID
  //   const fromPeerId = peers[fromUserId]; // Get caller's Peer ID
  //   const toPeerId = peers[toSocketId]; // ✅ Get friend's Peer ID from their socket.id

  //   if (toSocketId && toPeerId) {
  //     io.to(toSocketId).emit("incoming-call", { fromUserId, fromPeerId });
  //   }
  // });

  // socket.on("request-peer-id", ({ toUserId }, callback) => {
  //   const toSocketId = userSocketMp[toUserId]; // Get friend's socket ID
  //   // console.log("socket id of friend ", toSocketId);
  //   const peerId = peers[toSocketId]; // ✅ Fetch peerId from socket.id
  //   callback({ peerId: peerId || null });
  // });

  //handle call rejection
  // socket.on("reject-call", ({ toUserId, fromUserId }) => {
  //   const fromSocketId = userSocketMp[fromUserId]; // Get caller's socket ID
  //   if (fromSocketId) {
  //     io.to(fromSocketId).emit("call-rejected", { toUserId });
  //   }
  // });

  // When a user ends the call
  // socket.on("end-call", ({ toUserId }) => {
  //   const receiverSocketId = userSocketMp[toUserId];
  //   if (receiverSocketId) {
  //     io.to(receiverSocketId).emit("call-end");
  //   }
  // });

  // console.log("a user connected", socket.id);
  const userId = socket.handshake.query.userId;
  // console.log("userId", userId);

  if (userId) {
    userSocketMp[userId] = socket.id;
  }

  //io.emit is used  to send  events to all  connected client
  //   console.log(userSocketMp);
  io.emit("onlineUsers", Object.keys(userSocketMp));

  // typing indicator
  socket.on("typing", ({ receiverId }) => {
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("typing", { senderId: userId });
    }
  });

  // message seen
  socket.on("markMessagesAsSeen", async ({ senderId }) => {
    //update database
    await Message.updateMany(
      {
        senderId,
        receiverId: userId,
        seen: false,
      },
      {
        seen: true,
      },
    );
    //notify sender
    const senderSocketId = getReceiverSocketId(senderId);
    if (senderSocketId) {
      io.to(senderSocketId).emit("messagesSeen", { readerId: userId });
    }
  });

  //socket.on is used to listen to a specific event . can be used both on server and client side
  socket.on("disconnect", () => {
    // console.log("user disconnected", socket.id);
    // Check: Is this old socket still the current socket?
    if (userSocketMp[userId] === socket.id) {
      delete userSocketMp[userId];
    }
    // delete peers[userId];
    io.emit("onlineUsers", Object.keys(userSocketMp));
  });
});

export { app, io, server };
