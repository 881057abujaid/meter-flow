import ApiKey from "../models/ApiKey.js";
import { generateApiKey } from "../utils/generateApiKey.js";

export const createApiKey = async (req, res) =>{
    try {
        const { apiId } = req.params;

        const newKey = generateApiKey();

        const apiKey = await ApiKey.create({
            api: apiId,
            key: newKey,
        });

        res.status(201).json({
            _id: apiKey._id,
            api: apiKey.api,
            key: apiKey.key,
            status: apiKey.status,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

export const revokeApiKey = async (req, res) =>{
    try {
        const { keyId } = req.params;

        const apiKey = await ApiKey.findByIdAndUpdate(keyId, {status: "revoked"}, {new: true});

        if(!apiKey){
            return res.status(404).json({ message: "API Key not found" });
        }

        res.status(200).json({ message: "API Key revoked successfully", apiKey });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};