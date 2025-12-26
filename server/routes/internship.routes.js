const express = require('express');
const router = express.Router();
const {
    getInternships,
    createInternship,
    updateInternship,
    deleteInternship
} = require('../controllers/internshipController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getInternships)
    .post(protect, createInternship);

router.route('/:id')
    .put(protect, updateInternship)
    .delete(protect, deleteInternship);

module.exports = router;
