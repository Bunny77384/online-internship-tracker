const jwt = require('jsonwebtoken');
const User = require('../models/User.model');

const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            if (!require('../config/db').isDBConnected()) {
                 // Mock User Fetch
                 req.user = global.mockUsers.find(u => u._id === decoded.id);
                 if(!req.user) {
                     // If server restarted, memory is cleared, so create a temporary one to avoid crashing
                      req.user = { _id: decoded.id, name: 'Demo User', email: 'demo@example.com' };
                 }
            } else {
                req.user = await User.findById(decoded.id).select('-password');
            }

            next();
        } catch (error) {
            console.error(error);
            res.status(401);
            throw new Error('Not authorized, token failed');
        }
    }

    if (!token) {
        res.status(401);
        throw new Error('Not authorized, no token'); // In a real app, handle this with a custom error handler
    }
};

module.exports = { protect };
