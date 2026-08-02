import jwt, { decode } from "jsonwebtoken";
import User from "../models/user.model.js";
import { NotFoundError, UnauthenticatedError } from "../errors/index.js";

const protectRoute = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer")) {
    throw new UnauthenticatedError("Authentication invalid");
  }
  // const token = req.cookies.jwt;
  const token = authHeader.split(" ")[1];
  if (!token) {
    throw new UnauthenticatedError("Not authorized, no token");
  }
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  if (!decoded) {
    throw new UnauthenticatedError("Not authorized, Invalid token");
  }
  const user = await User.findById(decoded.userId).select("-password");
  // console.log(user);
  if (!user) {
    throw new NotFoundError("User not found");
  }
  req.user = user;
  next();
};

export default protectRoute;
// In the above snippet, we have created a middleware function protectRoute that checks if the user is authenticated or not. If the user is authenticated, it will add the user object to the request object and call the next middleware function. If the user is not authenticated, it will return an error response.
