import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { authenticateAdmin } from "../../middleware/authenticate.js";
import {
  createContactInquiry,
  getContactInquiries,
  retryContactNotification,
  updateContactInquiry
} from "./contact.controller.js";

const router = Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many messages. Please try again later."
  }
});

router.get("/", authenticateAdmin, getContactInquiries);
router.post("/", inquiryLimiter, createContactInquiry);
router.patch("/:id", authenticateAdmin, updateContactInquiry);
router.post("/:id/resend-notification", authenticateAdmin, retryContactNotification);

export default router;