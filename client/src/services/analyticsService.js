import api from "./api";

export const getTotalRequests = async () =>{
    const res = await api.get("/analytics/total");
    return res.data;
};

export const getUsageStats = async () =>{
    const res = await api.get("/analytics/usage");
    return res.data;
};

export const getErrorStats = async () =>{
    const res = await api.get("/analytics/errors");
    return res.data;
};