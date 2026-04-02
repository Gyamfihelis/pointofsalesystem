# SwiftPOS Backend
> Secure Express API for Paystack transaction verification and admin management.

## 🚀 Getting Started

### 📦 Prerequisites
- **Node.js**: v16+
- **npm**: v8+

### 🛠️ Configuration
1. Update `server/.env` with your **Paystack Secret Key** (`sk_test_...`).
2. Do **not** use the Secret Key in your frontend React code.

### 🏃 Running locally
```bash
# From the root project directory:
npm start --prefix server

# Or directly in the server folder:
cd server
npm start
```

## 📡 API Endpoints

### `GET /api/verify-payment/:reference`
- **Description**: Securely verifies a Paystack transaction reference using your secret key.
- **Example**: `http://localhost:3000/api/verify-payment/T123456789`
- **Response**: Returns the verified transaction data (amount, status, etc.).

### `GET /health`
- **Description**: Returns the operational status of the server.
