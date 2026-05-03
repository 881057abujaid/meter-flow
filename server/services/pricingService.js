import { plans } from "../config/plan.js";

export const calculateBilling = (totalRequests, userPlan) =>{
    const plan = plans[userPlan || "free"];
    const freeLimit = plan.freeLimit;

    if(totalRequests <= freeLimit){
        return {
            billableRequests: 0,
            amount: 0,
        };
    }

    const extra = totalRequests - freeLimit;
    const units = Math.ceil(extra / 100);
    const amount = units * 0.5;

    return {
        billableRequests: extra,
        amount
    };
};