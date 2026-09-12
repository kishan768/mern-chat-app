import { StatusCodes } from "http-status-codes";
import { BadRequestError, NotFoundError } from "../errors/index.js";
import FriendRequest from "../models/user.friendRequest.model.js";
import User from "../models/user.model.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

export const getAllUsers = async (req, res) => {
  const logedInUserId = req.user._id;

  const limit = Number(req.query.limit) || 20;

  const cursor = req.query.cursor;

  const loggedInUserFriend = await User.findOne({ _id: logedInUserId }).select(
    "friends",
  );

  let query = {
    _id: { $nin: [logedInUserId, ...loggedInUserFriend.friends] },
  };

  if (cursor) {
    query._id.$lt = cursor;
  }

  const filterUsers = await User.find(query)
    .select("fullName profilePic")
    .sort({ _id: -1 })
    .limit(limit + 1);

  const hasMore = filterUsers.length > limit;
  if (hasMore) {
    filterUsers.pop();
  }
  const nextCursor = hasMore ? filterUsers[filterUsers.length - 1]._id : null;
  res.status(StatusCodes.OK).json({
    users: filterUsers,
    nextCursor,
    hasMore,
  });
};
export const getCurrectUser = async (req, res) => {
  res.status(StatusCodes.OK).json({ user: req.user });
};

export const getAllFriends = async (req, res) => {
  const logedInUserId = req.user._id;
  const filterUsers = await User.find({ _id: logedInUserId })
    .select("-password")
    .populate("friends", "fullName profilePic")
    .lean();
  res.status(StatusCodes.OK).json(filterUsers);
};

export const sendFriendRequest = async (req, res) => {
  const { receiver: receiverId } = req.body;
  const senderId = req.user._id;
  if (!senderId || !receiverId) {
    throw new NotFoundError("User not found");
  }
  if (senderId.toString() === receiverId.toString()) {
    throw new BadRequestError("You can't add yourself as a friend.");
  }
  const sender = await User.findOne({ _id: senderId });
  const receiver = await User.findOne({ _id: receiverId });
  if (!sender || !receiver) {
    throw new NotFoundError("User not found");
  }

  // check if there is alredy friends

  if (sender.friends.includes(receiverId)) {
    throw new BadRequestError("Already friends");
  }

  // Add friend request logic (You can create a separate FriendRequest model
  // if the friend is already sent a friend request
  const exitingRequest = await FriendRequest.exists({
    sender: senderId,
    receiver: receiverId,
    status: "pending",
  });
  if (exitingRequest) {
    throw new BadRequestError("friend request already send");
  }

  // save friend request
  const friendRequest = await FriendRequest.create({
    sender: senderId,
    receiver: receiverId,
  });

  //socket nottification
  const senderSocketId = getReceiverSocketId(receiverId);

  if (senderSocketId) {
    io.to(senderSocketId).emit("sendFriendRequest", {
      userId: senderId,
      fullName: sender.fullName,
    });
  }

  res
    .status(StatusCodes.CREATED)
    .json({ msg: "friend request sent", friendRequest });
};

export const acceptFriendRequest = async (req, res) => {
  const requestId = req.params.id;
  const friendRequest = await FriendRequest.findById(requestId);

  if (!friendRequest || friendRequest.status !== "pending") {
    throw new NotFoundError("Friend request not found");
  }
  const sender = await User.findById(friendRequest.sender);
  const receiver = await User.findById(friendRequest.receiver);
  if (!sender || !receiver) {
    throw new NotFoundError("User not found");
  }

  // Add each other as friends
  sender.friends.push(receiver._id);
  receiver.friends.push(sender._id);

  await sender.save();
  await receiver.save();

  // Update request status
  friendRequest.status = "accept";
  await friendRequest.save();

  //socket nottification
  const senderSocketId = getReceiverSocketId(sender._id.toString());

  if (senderSocketId) {
    io.to(senderSocketId).emit("friendRequestAccepted", {
      userId: receiver._id,
      fullName: receiver.fullName,
    });
  }

  res.status(StatusCodes.OK).json({ msg: "Friend request accepted" });
};

//get pending friend request for a user

export const getPendingRequest = async (req, res) => {
  const userId = req.user._id;
  const requests = await FriendRequest.find({
    receiver: userId,
    status: "pending",
  }).populate("sender", "username");
  // if (requests.length < 1) {
  //   throw new BadRequestError("No any friend request");
  // }

  res.status(StatusCodes.OK).json({ requests });
};

export const declineFriendRequest = async (req, res) => {
  const requestId = req.params.id;

  const friendRequest = await FriendRequest.findById(requestId);

  const sender = await User.findById(friendRequest.sender);
  const receiver = await User.findById(friendRequest.receiver);
  if (!friendRequest || friendRequest.status !== "pending") {
    throw new NotFoundError("Friend request not found");
  }
  friendRequest.status = "decline";
  await friendRequest.save();
  //socket nottification
  const senderSocketId = getReceiverSocketId(sender._id.toString());

  if (senderSocketId) {
    io.to(senderSocketId).emit("friendRequestRejected", {
      userId: receiver._id,
      fullName: receiver.fullName,
    });
  }

  res.status(StatusCodes.OK).json({ msg: "Friend request declined" });
};
