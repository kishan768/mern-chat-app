import FriendRequest from "../models/user.friendRequest.model.js";
import User from "../models/user.model.js";

export const getUsersForSidebar = async (req, res) => {
  try {
    const logedInUserId = req.user._id;

    const filterUsers = await User.find({ _id: { $ne: logedInUserId } }).select(
      "-password"
    );
    res.status(200).json(filterUsers);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getAllFriends = async (req, res) => {
  try {
    const logedInUserId = req.user._id;
    const filterUsers = await User.find({ _id: logedInUserId }, "friends")
      .populate("friends")
      .select("-password");
    res.status(200).json(filterUsers);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const sendFriendRequest = async (req, res) => {
  try {
    const { senderId, receiverId } = req.body;

    if (senderId === receiverId) {
      return res
        .status(400)
        .json({ message: "You can't add yourself as a friend." });
    }
    const sender = await User.findById(senderId);
    const receiver = await User.findById(receiverId);
    if (!senderId || !receiverId) {
      return res.status(404).json({ message: "User not found" });
    }

    // check if there is alredy friends

    if (sender.friends.includes(receiverId)) {
      return res.status(400).json({ message: "Already friends" });
    }

    // Add friend request logic (You can create a separate FriendRequest model
    // if the friend is already sent a friend request
    const exitingRequest = await FriendRequest.findOne({
      sender: senderId,
      receiver: receiverId,
      status: "pending",
    });
    if (exitingRequest) {
      return res.status(400).json({ message: "friend request already send" });
    }

    // save friend request
    const friendRequest = new FriendRequest({
      receiver: receiverId,
      sender: senderId,
    });
    friendRequest.save();

    res.status(200).json({ message: "friend request sent" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const acceptFriendRequest = async (req, res) => {
  try {
    const requestId = req.params.id;
    const friendRequest = await FriendRequest.findById(requestId);

    if (!friendRequest || friendRequest.status !== "pending") {
      return res.status(404).json({ message: "Friend request not found" });
    }
    const sender = await User.findById(friendRequest.sender);
    const receiver = await User.findById(friendRequest.receiver);
    if (!sender || !receiver) {
      return res.status(404).json({ message: "User not found" });
    }

    // Add each other as friends
    sender.friends.push(receiver._id);
    receiver.friends.push(sender._id);

    await sender.save();
    await receiver.save();

    // Update request status
    friendRequest.status = "accepted";
    await friendRequest.save();

    res.status(200).json({ message: "Friend request accepted" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

//get pending friend request for a user

export const getPendingRequest = async (req, res) => {
  try {
    const userId = req.user._id;
    const requests = await FriendRequest.find({
      receiver: userId,
      status: "pending",
    }).populate("sender", "username");
    if (requests.length < 1) {
      return res.status(400).json({ message: "No any friend request" });
    }

    res.status(200).json({ requests });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const declineFriendRequest = async (req, res) => {
  try {
    const requestId = req.params.id;
    const friendRequest = await FriendRequest.findById(requestId);
    if (!friendRequest || friendRequest.status !== "pending") {
      return res.status(404).json({ message: "Friend request not found" });
    }
    friendRequest.status = "decline";
    await friendRequest.save();

    res.status(200).json({ message: "Friend request declined" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};
