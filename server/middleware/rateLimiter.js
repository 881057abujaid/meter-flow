import redis from "../config/redis.js";
import { plans } from "../config/plan.js";
import User from "../models/User.js";

export const rateLimiter = async (req, res, next) =>{
    try {
        const apiKey = req.apiKey.key;

        // 1. Get user plan
        const user = await User.findById(req.api.owner);
        if(!user) throw new Error("User not found");

        // 2. Get plan limits
        const plan = plans[user.plan || "free"];
        const limit = plan.rateLimit;

        const window = 60;

        // 3. Check rate limit
        const redisKey = `rate:${apiKey}`;
        const current = await redis.incr(redisKey);

        if(current === 1){
            await redis.expire(redisKey, window);
        }

        if(current > limit){
            return res.status(429).json({ message: `Rate limit exceeded. Upgrade to ${user.plan.toUpperCase()} plan to increase limit` });
        }

        next();
    } catch (error) {
        console.error("Rate limiting error:", error.message);
        next();
    }
};