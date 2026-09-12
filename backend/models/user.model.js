import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "please provide name"],
    },
    username: {
      type: String,
      required: [true, "please provide username"],
      unique: true,
      index: true,
    },
    password: {
      type: String,
      minlength: 6,
      required: function () {
        return this.authProvider === "local";
      },
    },
    gender: {
      type: String,
      enum: ["male", "female"],
      required: function () {
        return this.authProvider === "local";
      },
    },
    profilePic: {
      type: String,
      default: "",
    },
    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },
    providerId: {
      type: String,
      index: true,
    },
    friends: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // Friend list
  },
  { timestamps: true },
);

//instanse method to hash the password

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  // console.log(salt);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.createJWT = function () {
  return jwt.sign(
    { userId: this._id, fullName: this.fullName },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_LIFETIME,
    },
  );
};

const User = mongoose.model("User", userSchema);

export default User;
