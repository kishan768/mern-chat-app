import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import generateTokenAndSetCookie from "../utils/generateToken.js";
import { createCustomError, CustomAPIError } from "../errors/custom-error.js";
import { StatusCodes } from "http-status-codes";
import { BadRequestError, UnauthenticatedError } from "../errors/index.js";
export const signup = async (req, res) => {
  const { fullName, username, password, confirmPassword, gender } = req.body;
  if (password !== confirmPassword) {
    throw new BadRequestError("password don't match");
  }

  const user = await User.findOne({ username });
  if (user) {
    throw new BadRequestError("username alredy exists");
  }
  //hash password here

  // const salt = await bcrypt.getSalt(10);

  const hashPassword = await bcrypt.hash(password, 10);

  //https://avatar.iran.liara.run/public/boy?username=Scott

  const boyProfilePic = `https://avatar.iran.liara.run/public/boy?username=${username}`;
  const girlProfilePic = `https://avatar.iran.liara.run/public/girl?username=${username}`;

  const newUser = new User({
    fullName,
    username,
    password: hashPassword,
    gender,
    profilePic: gender === "male" ? boyProfilePic : girlProfilePic,
  });

  if (newUser) {
    // generate jwt token here

    generateTokenAndSetCookie(newUser._id, res);

    await newUser.save();
    res.status(201).json({
      _id: newUser._id,
      fullName: newUser.fullName,
      username: newUser.username,
      profilePic: newUser.profilePic,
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

  generateTokenAndSetCookie(user._id, res);

  res.status(201).json({
    _id: user._id,
    fullName: user.fullName,
    username: user.username,
    profilePic: user.profilePic,
  });
};
export const logout = async (req, res) => {
  res.cookie("jwt", "", { maxAge: 0 });
  res.status(200).json({ message: "logout successfully" });
};
