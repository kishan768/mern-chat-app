import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    if (!token) {
      return res.status(401).json({ error: "Not authorized, no token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
      return res.status(401).json({ error: "Not authorized, Invalid token" });
    }
    const user = await User.findById(decoded.userId).select("-password");
    // console.log(user);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    console.log("error in protecteroute middleware", error.message);
    res.status(401).json({ error: "Not authorized, token failed" });
  }
};

export default protectRoute;
// In the above snippet, we have created a middleware function protectRoute that checks if the user is authenticated or not. If the user is authenticated, it will add the user object to the request object and call the next middleware function. If the user is not authenticated, it will return an error response.
