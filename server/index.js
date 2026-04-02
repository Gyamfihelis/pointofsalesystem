const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'db.json');

// Middleware
app.use(cors());
app.use(express.json());

// ── Database Helper ─────────────────────────────────────────────────────────
// Lightweight JSON file-based database
const getDB = () => {
    if (!fs.existsSync(DB_PATH)) {
        const initial = {
            users: [
                { id: 'usr_001', username: 'admin', password: 'admin123', name: 'Admin User', role: 'admin' },
                { id: 'usr_002', username: 'manager', password: 'mgr123', name: 'Store Manager', role: 'manager' },
                { id: 'usr_003', username: 'cashier', password: 'cash123', name: 'Cashier One', role: 'cashier' }
            ],
            products: [],
            orders: [],
            settings: { taxRate: 10, currency: 'GHS' }
        };
        fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
    }
    return JSON.parse(fs.readFileSync(DB_PATH));
};

const saveDB = (data) => {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

// ── Auth API ────────────────────────────────────────────────────────────────
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    const db = getDB();
    const user = db.users.find(u => u.username === username && u.password === password);

    if (user) {
        // In a real app, we would issue a JWT here
        res.status(200).json({ success: true, user: { id: user.id, username: user.username, role: user.role, name: user.name } });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

// ── Products API ────────────────────────────────────────────────────────────
app.get('/api/products', (req, res) => {
    const db = getDB();
    res.json(db.products);
});

app.post('/api/products', (req, res) => {
    const db = getDB();
    const newProduct = { ...req.body, id: `prod_${Date.now()}` };
    db.products.push(newProduct);
    saveDB(db);
    res.status(201).json(newProduct);
});

// ── Orders API ──────────────────────────────────────────────────────────────
app.get('/api/orders', (req, res) => {
    const db = getDB();
    res.json(db.orders);
});

app.post('/api/orders', (req, res) => {
    const db = getDB();
    const newOrder = { 
        ...req.body, 
        id: `ord_${Date.now()}`, 
        createdAt: new Date().toISOString(),
        status: 'completed'
    };
    db.orders.push(newOrder);
    saveDB(db);
    res.status(201).json(newOrder);
});

// ── Paystack Payment Verification ───────────────────────────────────────────
app.get('/api/verify-payment/:reference', async (req, res) => {
    const { reference } = req.params;
    const SECRET = process.env.PAYSTACK_SECRET_KEY;

    if (!SECRET) return res.status(500).json({ error: 'Secret Key missing' });

    try {
        const response = await axios.get(`https://api.paystack.co/transaction/verify/${reference}`, {
            headers: { Authorization: `Bearer ${SECRET}` }
        });

        if (response.data.data.status === 'success') {
            res.status(200).json({ success: true, data: response.data.data });
        } else {
            res.status(400).json({ success: false, message: 'Payment verification failed' });
        }
    } catch (error) {
        res.status(500).json({ error: 'API Request failed' });
    }
});

// ── Health & Start ──────────────────────────────────────────────────────────
app.get('/health', (req, res) => res.json({ status: 'OK', version: '1.2.0' }));

app.listen(PORT, () => {
    console.log(`🚀 SwiftPOS Full Backend running at http://localhost:${PORT}`);
    getDB(); // Ensure DB exists
});
