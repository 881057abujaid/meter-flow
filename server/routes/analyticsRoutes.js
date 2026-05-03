import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
    getTotalRequests,
    getUsageStats,
    getErrorStats
} from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/total", protect, getTotalRequests);
router.get("/usage", protect, getUsageStats);
router.get("/errors", protect, getErrorStats);

export default router;