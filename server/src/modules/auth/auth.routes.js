import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { authenticateAdmin } from "../../middleware/authenticate.js";
import {
  getAdminSession,
  loginAdmin,
  logoutAdmin
} from "./auth.controller.js";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many sign-in attempts. Please try again later."
  }
});

router.post("/login", loginLimiter, loginAdmin);
router.post("/logout", logoutAdmin);
router.get("/me", authenticateAdmin, getAdminSession);

export default router;