import express from "express";
import { validateApiKey } from "../middleware/validateApiKey.js";
import { forwardRequest } from "../services/gatewayService.js";
import { rateLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();

router.use("/:apiId", validateApiKey, rateLimiter, forwardRequest);

export default router;