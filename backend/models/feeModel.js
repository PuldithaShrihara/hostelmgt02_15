const mongoose = require('mongoose');

const feeSchema = mongoose.Schema({
    roomType: {
        type: String,
        required: true,
        enum: ['single', 'double', 'triple', 'four-person']
    },
    facilityType: {
        type: String,
        required: true,
        enum: ['AC', 'Non-AC']
    },
    baseFee: {
        type: Number,
        required: true
    },
    facilityCharge: {
        type: Number,
        required: true,
        default: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Fee', feeSchema);
