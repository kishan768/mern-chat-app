import { Server } from "socket.io";
import http from "http";

import express from "express";

const app = express();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST"],
  },
});

export const getReceiverSocketId = (receiverId) => {
  return userSocketMp[receiverId];
};

const userSocketMp = {}; //{userId:socketId}

io.on("connection", (socket) => {
  console.log("a user connected", socket.id);

  const userId = socket.handshake.query.userId;
  //not getting userId need to troubleshoot
  console.log("userId", userId);
  if (userId !== undefined) {
    userSocketMp[userId] = socket.id;
  }

  //io.emit is used  to send  enevts to all  connected client
  //   console.log(userSocketMp);
  io.emit("getOnlineUser", Object.keys(userSocketMp));

  //socket.on is used to listen to a specific event . can be used both on server and client side
  socket.on("disconnect", () => {
    console.log("user disconnected", socket.id);
    delete userSocketMp[userId];
    io.emit("getOnlineUser", Object.keys(userSocketMp));
  });
});

export { app, io, server };
