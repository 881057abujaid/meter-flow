import razorpay from "../config/razorpay.js";
import User from "../models/User.js";
import crypto from "crypto";

// Create Order
export const createOrder = async (req, res) =>{
    try {
        const { plan } = req.body;

        const amount = plan === "pro" ? 50000 : 0;

        const options = {
            amount,
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        };

        const order = await razorpay.orders.create(options);

        res.status(200).json(order);
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message });
    }
};

// Verify Payment
export const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            plan
        } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_SECRET_KEY)
            .update(body.toString())
            .digest("hex");

        if(expectedSignature !== razorpay_signature) {
            return res.status(400).json({success: false, message: "Payment verification failed"});
        }

        // Payment Success
        const user = await User.findById(req.user.id);
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();

        // Ensure payment records exists
        if(!user.paymentHistory) {
            user.paymentHistory = [];
        }

        // Check if already paid for current month
        const paidForCurrentMonth = user.paymentHistory.some(p => 
            p.month === currentMonth && p.year === currentYear
        );

        if(paidForCurrentMonth) {
            return res.status(400).json({success: false, message: "Already subscribed for this month"});
        }

        // Update plan status
        user.plan = plan;
        user.planExpiry = new Date();
        user.planExpiry.setMonth(user.planExpiry.getMonth() + 1);

        // Add to payment history
        user.paymentHistory.push({
            plan,
            amount: plan === "pro" ? 500 : 0,
            date: new Date(),
            paymentId: razorpay_payment_id
        });

        await user.save();

        res.json({success: true, message: "Payment verified successfully"});
    } catch (error) {
        
    }
}
