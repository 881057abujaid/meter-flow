import Usage from "../models/Usage.js";

export const getUsageForPeriod = async (apiIds, start, end) =>{
    return await Usage.aggregate([
        {
            $match: {
                api: { $in: apiIds },
                timestamp: {
                    $gte: start,
                    $lte: end
                }
            }
        },
        {
            $group: {
                _id: null,
                totalRequests: { $sum: 1 }
            }
        }
    ]);
};