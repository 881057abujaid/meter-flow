# ⚡ Meter Flow - API Infrastructure & Monitoring

![Cyber Neon Theme](https://img.shields.io/badge/UI-Cyber%20Neon-00f2fe?style=for-the-badge)
![MERN Stack](https://img.shields.io/badge/Stack-MERN-indigo?style=for-the-badge)
![Razorpay](https://img.shields.io/badge/Payments-Razorpay-blue?style=for-the-badge)

**Meter Flow** is a premium, high-performance API Monitoring and Gateway solution. It allows developers to track their API usage, monitor latency, and analyze errors in real-time through a stunning Cyber Neon glassmorphism interface.

---

## 🚀 Key Features

- **🌐 API Gateway**: Forward your requests through our secure gateway to automatically log latency, status codes, and usage counts.
- **📊 Real-time Analytics**: High-impact visual dashboards with interactive charts (Usage History, Error Distribution).
- **🛡️ API Key Management**: Generate, revoke, and manage multiple API keys for different services.
- **💳 Pro Subscription**: Integrated Razorpay payment gateway for upgrading to premium plans.
- **🌌 Cyber Neon UI**: A state-of-the-art dark-themed interface with glassmorphism, neon glows, and smooth animations.
- **📈 Global Monitoring**: Track your API status and server nodes across the globe.

---

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS (v4), Recharts, Lucide Icons, Axios.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose).
- **Authentication**: JWT (JSON Web Tokens).
- **Payments**: Razorpay Node SDK.
- **Logging**: Custom Gateway Middleware for real-time tracking.

---

## 📦 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/881057abujaid/meter-flow.git
cd meter-flow
```

### 2. Server Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```
Run the server:
```bash
npm run dev
```

### 3. Client Setup
```bash
cd ../client
npm install
```
Create a `.env` file in the `client` directory:
```env
VITE_RAZORPAY_KEY=your_razorpay_key
```
Run the client:
```bash
npm run dev
```

---

## 🔌 How the Gateway Works

To monitor your API traffic, simply redirect your requests through the Meter Flow Gateway:

**Endpoint Structure:**
`http://localhost:5000/api/gateway/:apiId/your-path`

**Example Request:**
```bash
curl -X GET "http://localhost:5000/api/gateway/65d8a.../users" \
     -H "x-api-key: YOUR_METER_FLOW_KEY"
```

Meter Flow will:
1. Validate the API Key.
2. Check Rate Limits.
3. Forward the request to your target URL.
4. Record the Latency and Response Status.
5. Return the response to the client.

---

## 🎨 UI Aesthetics

The project utilizes a **Cyber Neon** design system:
- **Primary Color**: `#00f2fe` (Neon Cyan)
- **Secondary Color**: `#7367f0` (Indigo)
- **Background**: `#030308` (Dark Navy/Black) with Neon Grid pattern.
- **Glassmorphism**: High-blur backdrop filters with subtle borders and shadows.

---

## 📜 License

This project is licensed under the MIT License.

---

### 👨‍💻 Developed by Abujaid Raja
*Meter Flow - Metering the flow of your data.*
