import api from "./api";

export const getApis = async () =>{
    const res = await api.get("/apis");
    return res.data;
};

export const createApi = async (data) =>{
    const res = await api.post("/apis", data);
    return res.data;
};

export const deleteApi = async (id) =>{
    const res = await api.delete(`/api/${id}`);
    return res.data;
};

export const generateKey = async (apiId) =>{
    const res = await api.post(`/apikey/${apiId}`);
    return res.data;
};

export const revokeKey = async (keyId) =>{
    const res = await api.patch(`/apikey/revoke/${keyId}`);
    return res.data;
};

export const testGateway = async (apiId, apiKey) =>{
    const res = await api.get(`/gateway/${apiId}/`, {
        headers: {
            "x-api-key": apiKey
        }
    });
    return res; // Returning full response to access status and data
};