const mongoose = require('mongoose');

const hostelSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    roomTypes: [{
        type: {
            type: String, // Single, Double, Triple
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        capacity: {
            type: Number,
            required: true
        },
        available: {
            type: Boolean,
            default: true
        }
    }],
    facilities: [String], // Array of strings like "WiFi", "AC"
    images: [String], // Array of/Url strings
}, {
    timestamps: true,
});

module.exports = mongoose.model('Hostel', hostelSchema);
