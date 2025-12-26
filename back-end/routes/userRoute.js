// routes/userRoute.js
import express from "express";
import { loginUser, registerUser } from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

// ✅ Add this to fix the 404 error
userRouter.get("/", (req, res) => {
  // Return dummy user for now
  res.json({
    id: "12345",
    name: "Test User",
    email: "test@example.com",
  });
});

export default userRouter;
