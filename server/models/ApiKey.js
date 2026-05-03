import mongoose from "mongoose";

const apiKeySchema = new mongoose.Schema({
    api: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Api"
    },
    key: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["active", "revoked"],
        default: "active"
    },
},
{timestamps: true}
);

const ApiKey = mongoose.model("ApiKey", apiKeySchema);

export default ApiKey;