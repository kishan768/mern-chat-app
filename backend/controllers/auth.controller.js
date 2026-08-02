import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import generateTokenAndSetCookie from "../utils/generateToken.js";
import { createCustomError, CustomAPIError } from "../errors/custom-error.js";
import { StatusCodes } from "http-status-codes";
import { BadRequestError, UnauthenticatedError } from "../errors/index.js";
export const signup = async (req, res) => {
  const { fullName, username, password, confirmPassword, gender } = req.body;
  if (!fullName || !username || !password || !confirmPassword || !gender) {
    throw new BadRequestError("please provide all values");
  }

  if (password !== confirmPassword) {
    throw new BadRequestError("password don't match");
  }

  const user = await User.findOne({ username });
  if (user) {
    throw new BadRequestError("username alredy exists");
  }

  //https://avatar.iran.liara.run/public/boy?username=Scott

  const boyProfilePic = `https://api.dicebear.com/9.x/avataaars/svg?seed=${username}`;
  const girlProfilePic = `https://api.dicebear.com/9.x/avataaars/svg?seed=${username}`;

  const newUser = new User({
    fullName,
    username,
    password,
    gender,
    profilePic: gender === "male" ? boyProfilePic : girlProfilePic,
  });
  if (newUser) {
    await newUser.save();
    const token = newUser.createJWT();
    // generateTokenAndSetCookie(newUser._id, res);

    res.status(201).json({
      _id: newUser._id,
      fullName: newUser.fullName,
      username: newUser.username,
      profilePic: newUser.profilePic,
      token,
    });
  } else {
    return res.status(400).json({ error: "Invalid user data " });
  }
};
export const login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    throw new BadRequestError("please provide username and password");
  }

  const user = await User.findOne({ username });
  const isPasswordCorrect = await bcrypt.compare(
    password,
    user?.password || "", // user empty spce to avoid unexpected string error
  );
  if (!user || !isPasswordCorrect) {
    throw new UnauthenticatedError("invalid credential");
  }
  const token = user.createJWT();
  // generateTokenAndSetCookie(user._id, res);

  res.status(201).json({
    _id: user._id,
    fullName: user.fullName,
    username: user.username,
    profilePic: user.profilePic,
    token,
  });
};
export const logout = async (req, res) => {
  res.cookie("jwt", "", { maxAge: 0 });
  res.status(200).json({ message: "logout successfully" });
};
