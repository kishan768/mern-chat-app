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
    },
    password: {
      type: String,
      required: [true, "please provide password"],
      minlength: 6,
    },
    gender: {
      type: String,
      required: true,
      enum: ["male", "female"],
    },
    profilePic: {
      type: String,
      default: "",
    },
    friends: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // Friend list
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;
