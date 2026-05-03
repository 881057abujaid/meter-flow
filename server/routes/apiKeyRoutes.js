import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createApiKey, revokeApiKey } from "../controllers/apiKeyController.js";

const router = express.Router();

router.post("/:apiId", protect, createApiKey);
router.patch("/revoke/:keyId", protect, revokeApiKey);

export default router;