import mongoose from "mongoose";

const usageSchema = new mongoose.Schema({
    apiKey: {
        type: String,
        index: true
    },
    api: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "APi",
        index: true
    },
    endpoint: String,
    method: String,
    status: Number,
    latency: Number,
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    }
});

usageSchema.index({ apiKey: 1, timestamp: -1 });

const Usage = mongoose.model("Usage", usageSchema);

export default Usage;