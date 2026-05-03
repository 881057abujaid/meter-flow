import api from "./api";

export const loginUser = async (data) =>{
    const res = await api.post("/users/login", data);
    return res.data;
};

export const signupUser = async (data) =>{
    const res = await api.post("/users/register", data);
    return res.data;
};

export const getProfile = async () => {
    const res = await api.get("/users/profile");
    return res.data;
};