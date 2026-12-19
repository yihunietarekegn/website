import { Router } from "express";
import { authenticateAdmin } from "../../middleware/authenticate.js";
import { getDashboardSummary } from "./admin.controller.js";

const router = Router();

router.get("/dashboard", authenticateAdmin, getDashboardSummary);

export default router;
