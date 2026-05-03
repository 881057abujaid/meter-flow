import Api from "../models/Api.js";
import ApiKey from "../models/ApiKey.js";
import mongoose from "mongoose";

export const createApi = async (req, res) =>{
    try {
        const { name, baseUrl } = req.body;

        if (!name || !baseUrl) {
            return res.status(400).json({ message: "Name and Base URL are required" });
        }

        const api = await Api.create({
            name,
            baseUrl,
            owner: req.user._id
        });

        res.status(201).json(api);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};
export const deleteApi = async (req, res) => {
    try {
        const { id } = req.params;
        const api = await Api.findOneAndDelete({ _id: id, owner: req.user._id });
        
        if (!api) {
            return res.status(404).json({ message: "API not found or unauthorized" });
        }

        // Also delete associated keys
        await ApiKey.deleteMany({ api: id });

        res.json({ message: "API and associated keys deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

export const getApis = async (req, res) => {
    try {
        const apis = await Api.aggregate([
            {
                $match: { owner: new mongoose.Types.ObjectId(req.user._id) }
            },
            {
                $lookup: {
                    from: "apikeys",
                    localField: "_id",
                    foreignField: "api",
                    as: "keys"
                }
            },
            {
                $sort: { createdAt: -1 }
            }
        ]);
        res.json(apis);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};