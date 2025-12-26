const express = require('express');
const router = express.Router();
const { predictSuccess, analyzeResume, bunnyChat } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/predict', protect, predictSuccess);
router.post('/analyze-resume', protect, analyzeResume);
router.post('/bunny-chat', protect, bunnyChat);

module.exports = router;
