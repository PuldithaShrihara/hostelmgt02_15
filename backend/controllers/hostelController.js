const asyncHandler = require('express-async-handler');
const Hostel = require('../models/hostelModel');

// @desc    Get all hostels
// @route   GET /api/hostels
// @access  Public
const getHostels = asyncHandler(async (req, res) => {
    const hostels = await Hostel.find({});
    res.json(hostels);
});

// @desc    Get single hostel
// @route   GET /api/hostels/:id
// @access  Public
const getHostelById = asyncHandler(async (req, res) => {
    const hostel = await Hostel.findById(req.params.id);

    if (hostel) {
        res.json(hostel);
    } else {
        res.status(404);
        throw new Error('Hostel not found');
    }
});

module.exports = {
    getHostels,
    getHostelById,
};
