import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { generateBillForUser } from "../services/billingEngine.js";

const router = express.Router();

router.post("/generate", protect, async (req, res) => {
    const start = new Date("2026-01-01");
    const end = new Date();

    const bill = await generateBillForUser(req.user.id, start, end);

    res.status(200).json(bill);
});

export default router;