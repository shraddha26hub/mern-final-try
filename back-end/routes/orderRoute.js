// routes/orderRoutes.js
import express from "express";
import {
  placeOrder,
  verifyOrder,
  userOrders,
  listOrders,
  updateStatus
} from "../controllers/orderController.js";
import authMiddleware from "../middleware/auth.js";
import adminMiddleware from "../middleware/auth.js"; // if using roles

const router = express.Router();

router.post("/place", authMiddleware, placeOrder);
router.post('/verify', verifyOrder); // Changed to GET for URL query support
router.get("/user", authMiddleware, userOrders);
router.get("/list", authMiddleware, adminMiddleware, listOrders); // Admin only
router.post("/status", authMiddleware, adminMiddleware, updateStatus); // Admin only

export default router;
