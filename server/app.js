import express from "express";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import apiRoutes from "./routes/apiRoutes.js";
import apiKeyRoutes from "./routes/apiKeyRoutes.js";
import gatewayRoutes from "./routes/gatewayRoutes.js";
import billingRoutes from "./routes/billingRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";

const app = express();

// Database connection
connectDB();

app.use(cors({
    origin: process.env.CLIENT_URL || "*",
    credentials: true
}));
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) =>{
    res.send("Meter Flow API is running...");
});

// Routes
app.use("/api/users", authRoutes);
app.use("/api/apis", apiRoutes);
app.use("/api/apikey", apiKeyRoutes);
app.use("/api/gateway", gatewayRoutes);
app.use("/api/billing", billingRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/analytics", analyticsRoutes);

export default app;