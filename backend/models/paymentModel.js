const mongoose = require('mongoose');

const paymentSchema = mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    amount: {
        type: Number,
        required: true
    },
    roomType: {
        type: String,
        required: true
    },
    facilityType: {
        type: String,
        required: true
    },
    paymentDate: {
        type: Date,
        default: Date.now
    },
    transactionReference: {
        type: String
    },
    proofUrl: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Processing', 'Accepted', 'Rejected', 'Overdue'],
        default: 'Pending'
    },
    adminRemarks: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Payment', paymentSchema);
