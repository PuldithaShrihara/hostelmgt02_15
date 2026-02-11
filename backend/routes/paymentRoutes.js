const express = require('express');
const router = express.Router();
const {
    calculateFee,
    submitPayment,
    getPayments,
    updatePaymentStatus,
    getFinanceSummary
} = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Calculate Fee (Anyone logged in)
router.post('/calculate', protect, calculateFee);

// Submit Payment (Students) - With File Upload
router.post('/', protect, upload.single('proof'), submitPayment);

// Get Payments (Admin sees all, Student sees theirs)
router.get('/', protect, getPayments);

// Get Summary (Admin only - technically should add admin middleware check but relying on protect + controller logic for now)
router.get('/summary', protect, getFinanceSummary);

// Update Status (Admin)
router.put('/:id', protect, updatePaymentStatus);

module.exports = router;
