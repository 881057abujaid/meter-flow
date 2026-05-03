import ApiKey from "../models/ApiKey.js";
import Api from "../models/Api.js";

export const validateApiKey = async (req, res, next) =>{
    try {
        const apiKeyValue = req.headers["x-api-key"];

        if(!apiKeyValue){
            return res.status(401).json({ message: "API key missing" });
        }

        const apiKey = await ApiKey.findOne({ key: apiKeyValue });

        if(!apiKey || apiKey.status !== "active"){
            return res.status(403).json({ message: "Invalid API key" });
        }

        const api = await Api.findById(apiKey.api);

        if(!api){
            return res.status(404).json({ message: "API not found" });
        }

        // Attach to request for next middleware
        req.api = api;
        req.apiKey = apiKey;

        next();
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};