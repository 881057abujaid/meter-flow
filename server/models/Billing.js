import mongoose from "mongoose";

const billingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        index: true
    },
    periodStart: Date,
    periodEnd: Date,
    totalRequests: Number,
    billableRequests: Number,
    amount: Number,
    status: {
        type: String,
        enum: ["pending", "paid", "overdue"],
        default: "pending"
    },
},
{timestamps: true}
);

const Billing = mongoose.model("Billing", billingSchema);
export default Billing;