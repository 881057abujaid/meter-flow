import Usage from "../models/Usage.js";

export const logUsage = async (data) =>{
    try {
        await Usage.create(data);
    } catch (error) {
        console.error("Failed to log usage:", error.message);
    }
};