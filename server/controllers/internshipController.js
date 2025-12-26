const Internship = require('../models/Internship.model');
const { isDBConnected } = require('../config/db');

// @desc    Get all internships
// @route   GET /api/internships
// @access  Private
const getInternships = async (req, res) => {
    if (!isDBConnected()) {
        const internships = global.mockInternships.filter(i => i.user === req.user._id).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
        const enhanced = internships.map(intern => {
             const daysSinceApplied = Math.floor((new Date() - new Date(intern.appliedDate)) / (1000 * 60 * 60 * 24));
             return { ...intern, isGhost: (intern.status === 'Applied' && daysSinceApplied > 30) };
        });
        return res.status(200).json(enhanced);
    }
    try {
        const internships = await Internship.find({ user: req.user.id }).sort({ createdAt: -1 });
        
        // Add ghost detection logic on read
        const enhancedInternships = internships.map(intern => {
            const internObj = intern.toObject();
            const daysSinceApplied = Math.floor((new Date() - new Date(intern.appliedDate)) / (1000 * 60 * 60 * 24));
            
            // Ghost logic: Applied > 30 days ago and status is still "Applied"
            internObj.isGhost = (intern.status === 'Applied' && daysSinceApplied > 30);
            return internObj;
        });

        res.status(200).json(enhancedInternships);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create new internship
// @route   POST /api/internships
// @access  Private
const createInternship = async (req, res) => {
    if (!req.body.company || !req.body.role) {
        res.status(400);
        return res.json({ message: 'Please add company and role' });
    }

    if (!isDBConnected()) {
        const internship = {
            _id: Math.random().toString(36).substr(2, 9),
            user: req.user._id,
            ...req.body,
            createdAt: new Date().toISOString()
        };
        global.mockInternships.push(internship);
        return res.status(201).json(internship);
    }

    try {
        const internship = await Internship.create({
            user: req.user.id,
            ...req.body
        });
        res.status(201).json(internship);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update internship
// @route   PUT /api/internships/:id
// @access  Private
const updateInternship = async (req, res) => {
    if (!isDBConnected()) {
        const index = global.mockInternships.findIndex(i => i._id === req.params.id);
        if (index === -1) return res.status(404).json({message: 'Not found'});
        if (global.mockInternships[index].user !== req.user._id) return res.status(401).json({message: 'Not authorized'});

        global.mockInternships[index] = { ...global.mockInternships[index], ...req.body };
        return res.status(200).json(global.mockInternships[index]);
    }

    const internship = await Internship.findById(req.params.id);

    if (!internship) {
        res.status(404);
        return res.json({ message: 'Internship not found' });
    }

    // Check for user
    if (!req.user) {
        res.status(401);
        return res.json({ message: 'User not found' });
    }

    // Make sure the logged in user matches the internship user
    if (internship.user.toString() !== req.user.id) {
        res.status(401);
        return res.json({ message: 'User not authorized' });
    }

    const updatedInternship = await Internship.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.status(200).json(updatedInternship);
};

// @desc    Delete internship
// @route   DELETE /api/internships/:id
// @access  Private
const deleteInternship = async (req, res) => {
    if (!isDBConnected()) {
        const index = global.mockInternships.findIndex(i => i._id === req.params.id);
        if (index === -1) return res.status(404).json({message: 'Not found'});
        if (global.mockInternships[index].user !== req.user._id) return res.status(401).json({message: 'Not authorized'});
        
        global.mockInternships.splice(index, 1);
        return res.status(200).json({ id: req.params.id });
    }

    const internship = await Internship.findById(req.params.id);

    if (!internship) {
        res.status(404);
        return res.json({ message: 'Internship not found' });
    }

    // Check for user
    if (!req.user) {
        res.status(401);
        return res.json({ message: 'User not found' });
    }

    // Make sure the logged in user matches the internship user
    if (internship.user.toString() !== req.user.id) {
        res.status(401);
        return res.json({ message: 'User not authorized' });
    }

    await internship.deleteOne();

    res.status(200).json({ id: req.params.id });
};

module.exports = {
    getInternships,
    createInternship,
    updateInternship,
    deleteInternship
};
