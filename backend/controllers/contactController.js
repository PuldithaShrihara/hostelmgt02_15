const asyncHandler = require('express-async-handler');
const Contact = require('../models/contactModel');

// @desc    Create new contact submission
// @route   POST /api/contact
// @access  Public
const createContact = asyncHandler(async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        res.status(400);
        throw new Error('Please fill in all fields');
    }

    const contact = await Contact.create({
        name,
        email,
        message,
    });

    if (contact) {
        res.status(201).json({
            _id: contact._id,
            name: contact.name,
            email: contact.email,
            message: contact.message,
        });
    } else {
        res.status(400);
        throw new Error('Invalid contact data');
    }
});

module.exports = {
    createContact,
};
