import axios from "axios";
import { logUsage } from "./logService.js";

export const forwardRequest = async (req, res) =>{
    const start = Date.now();
    const path = req.originalUrl.replace(`/api/gateway/${req.params.apiId}`, "");
    const targetUrl = `${req.api.baseUrl}${path}`;

    try {
        const response = await axios({
            method: req.method,
            url: targetUrl,
            headers: {
                "Content-Type": "application/json",
            },
            data: req.body,
            params: req.query,
            timeout: 5000
        });

        const latency = Date.now() - start;

        // Log Successful Usage
        await logUsage({
            apiKey: req.apiKey.key,
            api: req.api._id,
            endpoint: path,
            method: req.method,
            status: response.status,
            latency
        });

        // Set gateway metadata
        req.gatewayMeta = {
            status: response.status,
            latency
        };

        res.status(response.status).json(response.data);
    } catch (error) {
        const latency = Date.now() - start;

        // Log Failed Usage
        await logUsage({
            apiKey: req.apiKey.key,
            api: req.api._id,
            endpoint: path,
            method: req.method,
            status: error.response?.status || 500,
            latency
        });

        // Set gateway metadata
        req.gatewayMeta = {
            status: error.response?.status || 500,
            latency
        };

        res.status(500).json({
            message: "Gateway forwarding failed",
            error: error.message
        });
    }
};