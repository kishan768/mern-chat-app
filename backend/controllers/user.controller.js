import { StatusCodes } from "http-status-codes";
import { BadRequestError, NotFoundError } from "../errors/index.js";
import FriendRequest from "../models/user.friendRequest.model.js";
import User from "../models/user.model.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

export const getAllUsers = async (req, res) => {
  const logedInUserId = req.user._id;

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  // console.log(page, limit);
  let skip = (page - 1) * limit;

  const loggedInUser = await User.findById(logedInUserId).select("friends");

  // nin means {not in} means not include logedin user and all friend ,...logggedInuser.friend extract all friend
  const filterUsers = await User.find({
    _id: { $nin: [logedInUserId, ...loggedInUser.friends] },
  })
    .select("-password")
    .skip(skip)
    .limit(limit + 1);

  const hasMore = filterUsers.length > limit;
  if (hasMore) {
    filterUsers.pop();
  }
  res
    .status(StatusCodes.OK)
    .json({ users: filterUsers, page, hasMore: filterUsers.length === limit });
};
export const getCurrectUser = async (req, res) => {
  res.status(StatusCodes.OK).json({ user: req.user });
};
export const getAllFriends = async (req, res) => {
  const logedInUserId = req.user._id;
  const filterUsers = await User.find({ _id: logedInUserId })
    .select("-password")
    .populate("friends", "-password");

  res.status(StatusCodes.OK).json(filterUsers);
};

export const sendFriendRequest = async (req, res) => {
  const { receiver: receiverId } = req.body;
  const senderId = req.user._id;

  if (senderId === receiverId) {
    throw new BadRequestError("You can't add yourself as a friend.");
  }
  const sender = await User.findById(senderId);
  const receiver = await User.findById(receiverId);
  if (!senderId || !receiverId) {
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
  // const friendRequest = new FriendRequest({
  //   receiver: receiverId,
  //   sender: senderId,
  // });
  // await friendRequest.save();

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
