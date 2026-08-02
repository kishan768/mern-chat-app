import { StatusCodes } from "http-status-codes";
import NotFoundError from "../errors/not-found.js";
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

export const sendMessage = async (req, res) => {
  const { message } = req.body;

  const { id: receiverId } = req.params;
  const senderId = req.user._id;
  let conversation = await Conversation.findOne({
    participants: { $all: [senderId, receiverId] },
  });
  // console.log(conversation);
  if (!conversation) {
    conversation = await Conversation.create({
      participants: [senderId, receiverId],
    });
  }
  const newMessage = new Message({
    senderId,
    receiverId,
    message,
  });
  if (newMessage) {
    conversation.messages.push(newMessage._id);
  }

  // await conversation.save();
  // await newMessage.save();

  await Promise.all([conversation.save(), newMessage.save()]); //save both conversation and message run parallelly

  // socket.io functionality will be added here

  const receiverSocketId = getReceiverSocketId(receiverId);
  if (receiverSocketId) {
    //io.to(receiverSocketId).emit() used to send event to specific client
    io.to(receiverSocketId).emit("newMessage", newMessage);
  }

  res.status(StatusCodes.OK).json(newMessage); //send response
};

export const getMessages = async (req, res) => {
  const { id: receiverID } = req.params;
  const senderId = req.user._id;

  const conversation = await Conversation.findOne({
    participants: { $all: [senderId, receiverID] },
  }).populate("messages"); // not references but actual messages

  if (!conversation) {
    return res.status(200).json([]);
  }

  const messages = conversation.messages;

  res.status(200).json(messages);
};
