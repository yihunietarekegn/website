import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { authenticateAdmin } from "../../middleware/authenticate.js";
import {
  createOrderRequest,
  getOrderRequests,
  retryOrderNotification,
  updateOrderStatus
} from "./order.controller.js";

const router = Router();

router.get("/", authenticateAdmin, getOrderRequests);
router.post(
  "/",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many order requests. Please try again later."
    }
  }),
  createOrderRequest
);
router.patch("/:id", authenticateAdmin, updateOrderStatus);
router.post("/:id/resend-notification", authenticateAdmin, retryOrderNotification);

export default router;