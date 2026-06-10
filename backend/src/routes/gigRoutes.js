const express = require('express');
const { createGig, getGigs, getGig, getMyGigs } = require('../controllers/gigController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/')
    .get(getGigs)
    .post(protect, createGig);

router.route('/my-gigs')
    .get(protect, getMyGigs);

router.route('/:id')
    .get(getGig);

module.exports = router;
