import Usage from "../models/Usage.js";
import Api from "../models/Api.js";

// Get Total Requests
export const getTotalRequests = async (req, res) =>{
    try {
    const userApis = await Api.find({ owner: req.user.id });

    const apiIds = userApis.map(api => api._id);
    const nodes = userApis.length;

    const count = await Usage.countDocuments({
        api: { $in: apiIds }
    });

    const latencyData = await Usage.aggregate([
        { $match: { api: { $in: apiIds } } },
        { $group: { _id: null, avgLatency: { $avg: "$latency" } } }
    ]);
    const avgLatency = latencyData[0]?.avgLatency || 0;

    res.status(200).json({ totalRequests: count, avgLatency, nodes });
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message });
    }
};

// Get Usage Graph (Daily)
export const getUsageStats = async (req, res) =>{
    try {
        const userApis = await Api.find({ owner: req.user.id });
        const apiIds = userApis.map(api => api._id);

        const data = await Usage.aggregate([
            {
                $match: {
                    api: { $in: apiIds }
                }
            },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$timestamp"
                        }
                    },
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { _id: 1 }
            }
        ]);

        res.status(200).json(data);
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message });
    }
};

// Error rate
export const getErrorStats = async (req, res) =>{
    try {
    const userApis = await Api.find({ owner: req.user.id });
    const apiIds = userApis.map(api => api._id);

    const data = await Usage.aggregate([
        {
            $match: {
                api: { $in: apiIds }
            }
        },
        {
            $group: {
                _id: "$status",
                count: { $sum: 1 }
            }
        }
    ]);

    res.status(200).json(data);
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message });
    }
};