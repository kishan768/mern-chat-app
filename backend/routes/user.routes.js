import express from "express";
import protectRoute from "../middleware/protectRoute.js";
import {
  acceptFriendRequest,
  declineFriendRequest,
  getAllFriends,
  getCurrectUser,
  getPendingRequest,
  getUsersForSidebar,
  sendFriendRequest,
} from "../controllers/user.controller.js";
const router = express.Router();

router.get("/", protectRoute, getUsersForSidebar);
router.get("/me", protectRoute, getCurrectUser);
router.get("/friends", protectRoute, getAllFriends);
router.post("/friends/request", protectRoute, sendFriendRequest);
router.post("/friends/accept/:id", protectRoute, acceptFriendRequest);
router.get("/friends/request", protectRoute, getPendingRequest);
router.post("/friends/decline/:id", protectRoute, declineFriendRequest);

export default router;
