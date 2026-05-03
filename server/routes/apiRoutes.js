import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createApi, getApis, deleteApi } from "../controllers/apiController.js";

const router = express.Router();

router.post("/", protect, createApi);
router.get("/", protect, getApis);
router.delete("/:id", protect, deleteApi);

export default router;