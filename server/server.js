require('dotenv').config();
require('./config/mockStore');
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { connectDB } = require('./config/db');

// Connect to Database
connectDB().catch(err => {
    console.error("Failed to connect to DB", err);
});

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));

// Placeholder Routes
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Import Routes (will create these next)
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/internships', require('./routes/internship.routes'));
app.use('/api/ai', require('./routes/ai.routes'));

// Error Handling Middleware
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

const PORT = process.env.PORT || 5000;

// Only run listen if not in Vercel environment (Vercel handles the server)
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
    });
}

module.exports = app;
