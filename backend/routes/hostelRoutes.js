const express = require('express');
const router = express.Router();
const { getHostels, getHostelById } = require('../controllers/hostelController');

router.get('/', getHostels);
router.get('/:id', getHostelById);

module.exports = router;
