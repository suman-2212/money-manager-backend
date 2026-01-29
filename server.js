require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

/* =========================
   Middleware
========================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

/* =========================
   MongoDB Atlas Connection
========================= */

// Debug (remove after success)
console.log('🔍 Mongo URI Loaded:', !!process.env.MONGO_URI);

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB Atlas Connected Successfully');
    })
    .catch((err) => {
        console.error('❌ MongoDB Connection Error:', err.message);
        process.exit(1);
    });

/* =========================
   Routes
========================= */
app.use('/api/transactions', require('./routes/transactions'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/accounts', require('./routes/accounts'));

/* =========================
   Health Check
========================= */
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Money Manager API is running',
        timestamp: new Date().toISOString(),
    });
});

/* =========================
   Root Route
========================= */
app.get('/', (req, res) => {
    res.json({
        message: 'Money Manager API',
        version: '1.0.0',
        endpoints: {
            transactions: '/api/transactions',
            dashboard: '/api/dashboard',
            accounts: '/api/accounts',
            health: '/health',
        },
    });
});

/* =========================
   404 Handler
========================= */
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

/* =========================
   Error Handler
========================= */
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(err.status || 500).json({
        message: err.message || 'Internal Server Error',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    });
});

/* =========================
   Start Server
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
