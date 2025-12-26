const mongoose = require('mongoose');

const internshipSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    company: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['Remote', 'Onsite', 'Hybrid'],
        default: 'Remote'
    },
    status: {
        type: String,
        enum: ['Applied', 'Scheduled', 'Shortlisted', 'Rejected', 'Completed'],
        default: 'Applied'
    },
    appliedDate: {
        type: Date,
        default: Date.now
    },
    deadline: {
        type: Date
    },
    notes: {
        type: String
    },
    applicationLink: {
        type: String
    },
    offerLetter: {
        type: String // Link to file
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Internship', internshipSchema);
