import Billing from "../models/Billing.js";
import Api from "../models/Api.js";
import { getUsageForPeriod } from "./billingService.js";
import { calculateBilling } from "./pricingService.js";
import User from "../models/User.js";

export const generateBillForUser = async (userId, start, end) =>{
    try {
        // 1. Get user & plan
        const user = await User.findById(userId);
        if(!user) throw new Error("User not found");

        const apis = await Api.find({ owner: userId });
        const apiIds = apis.map(api => api._id);

        // 2. Get total usage
        const usage = await getUsageForPeriod(apiIds, start, end);
        const totalRequests = usage[0]?.totalRequests || 0;

        // 3. Apply pricing
        const { billableRequests, amount } = calculateBilling(totalRequests, user.plan);

        // 4. Save billing record
        const bill = await Billing.create({
            user: userId,
            periodStart: start,
            periodEnd: end,
            totalRequests,
            billableRequests,
            amount
        });

        return {
            ...bill.toObject(),
            plan: user.plan,
            amountDue: amount,
            paymentHistory: user.paymentHistory || []
        };
    } catch (error) {
        console.error("Billing engine error:", error);
        throw error;
    }
}