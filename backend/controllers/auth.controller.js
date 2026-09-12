import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import { createCustomError, CustomAPIError } from "../errors/custom-error.js";
import { StatusCodes } from "http-status-codes";
import { OAuth2Client } from "google-auth-library";
import { BadRequestError, UnauthenticatedError } from "../errors/index.js";
import { attatchCookiesToResponse } from "../utils/jwt.js";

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
    attatchCookiesToResponse({ res, token });

    res.status(StatusCodes.CREATED).json({
      _id: newUser._id,
      fullName: newUser.fullName,
      username: newUser.username,
      profilePic: newUser.profilePic,
      token,
    });
  } else {
    throw new BadRequestError("Invalid user data ");
  }
};
export const login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    throw new BadRequestError("please provide username and password");
  }

  const user = await User.findOne({ username }).select(
    "_id fullName username password profilePic",
  );
  const isPasswordCorrect = await bcrypt.compare(
    password,
    user?.password || "", // user empty spce to avoid unexpected string error
  );
  if (!user || !isPasswordCorrect) {
    throw new UnauthenticatedError("invalid credential");
  }
  const token = user.createJWT();
  attatchCookiesToResponse({ res, token });

  res.status(StatusCodes.OK).json({
    _id: user._id,
    fullName: user.fullName,
    username: user.username,
    profilePic: user.profilePic,
    token,
  });
};
export const logout = async (req, res) => {
  // res.cookie("token", "logout", {
  //   httpOnly: true,
  //   expires: new Date(Date.now()),
  // });
  res.clearCookie("token", {
    httpOnly: true,
  });
  res.status(StatusCodes.OK).json({ message: "logout successfully" });
};

// google login route

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
export const googleLogin = async (req, res) => {
  const { credential } = req.body;

  if (!credential) {
    throw new BadRequestError("Google credential is required");
  }

  const ticket = await googleClient.verifyIdToken({
    idToken: credential,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();
  const { sub: googleId, email, name, picture } = payload;

  if (!email) {
    throw new BadRequestError("Google account email not available");
  }

  // Find existing Google user
  let user = await User.findOne({
    authProvider: "google",
    providerId: googleId,
  });
  // If user doesn't exist, create one
  if (!user) {
    user = await User.findOne({ username: email });
  }
  // console.log(user);
  if (!user) {
    try {
      user = await User.create({
        fullName: name,
        username: email,
        authProvider: "google",
        providerId: googleId,
        profilePic: picture || "",
      });
    } catch (error) {
      console.error("❌ CREATE USER ERROR:", error);
      throw new BadRequestError("Unable to create user");
    }
  }
  const token = user.createJWT();

  attatchCookiesToResponse({
    res,
    token,
  });

  res.status(StatusCodes.OK).json({
    _id: user._id,
    fullName: user.fullName,
    username: user.username,
    profilePic: user.profilePic,
  });
};
