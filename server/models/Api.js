import mongoose from "mongoose";

const apiSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    baseUrl: {
        type: String,
        required: true
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
}, 
{timestamps: true}
);

const Api = mongoose.model("Api", apiSchema);

export default Api;