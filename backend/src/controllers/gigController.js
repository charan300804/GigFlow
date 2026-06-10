const Gig = require('../models/Gig');

// @desc    Create new gig
// @route   POST /api/gigs
// @access  Private
exports.createGig = async (req, res, next) => {
    try {
        req.body.ownerId = req.user.id; // Add user to body

        const gig = await Gig.create(req.body);

        res.status(201).json({
            success: true,
            data: gig
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get all open gigs (with optional search)
// @route   GET /api/gigs
// @access  Public
exports.getGigs = async (req, res, next) => {
    try {
        let query;
        const reqQuery = { ...req.query };

        // Fields to exclude
        const removeFields = ['search'];
        removeFields.forEach(param => delete reqQuery[param]);

        // Create query string
        let queryStr = JSON.stringify(reqQuery);

        // Finding resource
        // Only return open gigs
        let findQuery = { status: 'open' };

        // Optional Search by Title
        if (req.query.search) {
            findQuery.title = { $regex: req.query.search, $options: 'i' };
        }

        query = Gig.find(findQuery).populate('ownerId', 'name email');

        // Executing query
        const gigs = await query;

        res.status(200).json({
            success: true,
            count: gigs.length,
            data: gigs
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single gig
// @route   GET /api/gigs/:id
// @access  Public
exports.getGig = async (req, res, next) => {
    try {
        const gig = await Gig.findById(req.params.id).populate('ownerId', 'name email');

        if (!gig) {
            return res.status(404).json({ success: false, error: 'Gig not found' });
        }

        res.status(200).json({
            success: true,
            data: gig
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get user's posted gigs
// @route   GET /api/gigs/my-gigs
// @access  Private
exports.getMyGigs = async (req, res, next) => {
    try {
        const gigs = await Gig.find({ ownerId: req.user.id }).populate('ownerId', 'name email');

        res.status(200).json({
            success: true,
            count: gigs.length,
            data: gigs
        });
    } catch (err) {
        next(err);
    }
};
