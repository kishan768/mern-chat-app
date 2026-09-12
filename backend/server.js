import "express-async-errors";
import express from "express";
import dotenv from "dotenv";
import path from "path";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";
import userRoutes from "./routes/user.routes.js";
import connectToMongoDB from "./db/connectToMongoDB.js";
import errorHandlerMiddleware from "./middleware/error-handler.js";
import cors from "cors";

import { app, server } from "./socket/socket.js";

import notFoundMiddleware from "./middleware/not-found.js";
import rateLimitter from "express-rate-limit";
import { requestTimer } from "./middleware/requestTimer .js";
const PORT = process.env.PORT || 5000;

const __dirname = path.resolve();

dotenv.config();

app.use(cors());
app.use(express.json());
app.use(cookieParser(process.env.JWT_SECRET)); //cookie parser middleware
app.use(
  rateLimitter({
    windowMs: 15 * 60 * 1000, //15 minute
    limit: 100,
    message: {
      success: false,
      message: "Too many requests try again later",
    },
    standardHeaders: "draft-8",
    legacyHeaders: false,
  }),
);

// app.use(requestTimer);
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);
// app.use(express.static(path.join(__dirname, "/frontend/dist")));
// app.use("/", (req, res) => {
//   console.log(req.signedCookies);
//   res.send("home page");
// });
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
});

// error handler
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

server.listen(PORT, () => {
  connectToMongoDB();
  console.log(`Server is listeining on port ${PORT}`);
});
