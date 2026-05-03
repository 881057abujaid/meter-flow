import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["admin", "owner", "consumer"],
        default: "consumer"
    },
    plan: {
        type: String,
        enum: ["free", "pro"],
        default: "free"
    },
    planExpiry: Date,
    paymentHistory: [
        {
            plan: String,
            amount: Number,
            date: { type: Date, default: Date.now },
            paymentId: String
        }
    ],}, 
{timestamps: true}
);

const User = mongoose.model("User", userSchema);

export default User;