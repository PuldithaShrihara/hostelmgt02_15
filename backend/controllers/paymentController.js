const asyncHandler = require('express-async-handler');
const Payment = require('../models/paymentModel');
const Fee = require('../models/feeModel');

// @desc    Calculate Hostel Fee
// @route   POST /api/payments/calculate
// @access  Private (Student)
const calculateFee = asyncHandler(async (req, res) => {
    const { roomType, facilityType } = req.body;

    let feeStructure = await Fee.findOne({ roomType, facilityType });

    // If no fee structure exists, create a default one for demo purposes (usually seeded by admin)
    if (!feeStructure) {
        // This is temporary logic to ensure the app works out of the box
        const basePrices = {
            'single': 5000,
            'double': 3000,
            'triple': 2500,
            'four-person': 2000
        };
        const facilityCharge = facilityType === 'AC' ? 2000 : 0;

        feeStructure = {
            baseFee: basePrices[roomType] || 2000,
            facilityCharge: facilityCharge,
            total: (basePrices[roomType] || 2000) + facilityCharge
        };
    } else {
        feeStructure = {
            ...feeStructure._doc,
            total: feeStructure.baseFee + feeStructure.facilityCharge
        };
    }

    res.json(feeStructure);
});

// @desc    Submit Payment
// @route   POST /api/payments
// @access  Private (Student)
const submitPayment = asyncHandler(async (req, res) => {
    const { amount, roomType, facilityType, transactionReference } = req.body;

    if (!req.file) {
        res.status(400);
        throw new Error('Please upload a payment proof');
    }

    const payment = await Payment.create({
        student: req.user.id,
        amount,
        roomType,
        facilityType,
        transactionReference,
        proofUrl: `/uploads/${req.file.filename}`,
        status: 'Pending'
    });

    res.status(201).json(payment);
});

// @desc    Get Payments (Admin: All, Student: Theirs)
// @route   GET /api/payments
// @access  Private
const getPayments = asyncHandler(async (req, res) => {
    let payments;

    if (req.user.role === 'admin') {
        payments = await Payment.find().populate('student', 'name email').sort({ createdAt: -1 });
    } else {
        payments = await Payment.find({ student: req.user.id }).sort({ createdAt: -1 });
    }

    res.json(payments);
});

// @desc    Update Payment Status
// @route   PUT /api/payments/:id
// @access  Private (Admin)
const updatePaymentStatus = asyncHandler(async (req, res) => {
    const { status, adminRemarks } = req.body;
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
        res.status(404);
        throw new Error('Payment not found');
    }

    payment.status = status || payment.status;
    payment.adminRemarks = adminRemarks || payment.adminRemarks;

    const updatedPayment = await payment.save();
    res.json(updatedPayment);
});

// @desc    Get Finance Summary
// @route   GET /api/payments/summary
// @access  Private (Admin)
const getFinanceSummary = asyncHandler(async (req, res) => {
    const totalPayments = await Payment.countDocuments();
    const pendingPayments = await Payment.countDocuments({ status: 'Pending' });
    const acceptedPayments = await Payment.countDocuments({ status: 'Accepted' });
    const rejectedPayments = await Payment.countDocuments({ status: 'Rejected' }); // Or Overdue

    // Calculate total revenue from accepted payments
    const revenueData = await Payment.aggregate([
        { $match: { status: 'Accepted' } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    const totalRevenue = revenueData.length > 0 ? revenueData[0].total : 0;

    res.json({
        totalPayments,
        pendingPayments,
        acceptedPayments,
        rejectedPayments,
        totalRevenue
    });
});

module.exports = {
    calculateFee,
    submitPayment,
    getPayments,
    updatePaymentStatus,
    getFinanceSummary
};
