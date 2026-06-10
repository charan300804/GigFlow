const express = require('express');
const { createBid, getBidsForGig, hireFreelancer } = require('../controllers/bidController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All bid routes require authentication
router.use(protect);

router.post('/', createBid);
router.get('/:gigId', getBidsForGig);
router.patch('/:bidId/hire', hireFreelancer);

module.exports = router;
