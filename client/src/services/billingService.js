import api from "./api";

export const getBillingSummary = async () =>{
    const res = await api.post("billing/generate");
    return res.data;
};

export const createOrder = async (plan) =>{
    const res = await api.post("/payment/create-order", { plan });
    return res.data;
};

export const verifyPayment = async (payload) =>{
    const res = await api.post("/payment/verify", payload);
    return res.data;
};