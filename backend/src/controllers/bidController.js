const Bid = require('../models/Bid');
const Gig = require('../models/Gig');
const mongoose = require('mongoose');
const { getIo } = require('../config/socket');

// @desc    Submit a bid for a gig
// @route   POST /api/bids
// @access  Private
exports.createBid = async (req, res, next) => {
    try {
        const { gigId, message, price } = req.body;

        const gig = await Gig.findById(gigId);
        if (!gig) {
            return res.status(404).json({ success: false, error: 'Gig not found' });
        }

        // Check if gig is open
        if (gig.status !== 'open') {
            return res.status(400).json({ success: false, error: 'Gig is no longer open' });
        }

        // Prevent owner from bidding
        if (gig.ownerId.toString() === req.user.id) {
            return res.status(400).json({ success: false, error: 'Cannot bid on your own gig' });
        }

        const bid = await Bid.create({
            gigId,
            freelancerId: req.user.id,
            message,
            price
        });

        res.status(201).json({
            success: true,
            data: bid
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get all bids for a gig (Owner only)
// @route   GET /api/bids/:gigId
// @access  Private
exports.getBidsForGig = async (req, res, next) => {
    try {
        const gig = await Gig.findById(req.params.gigId);
        if (!gig) {
            return res.status(404).json({ success: false, error: 'Gig not found' });
        }

        // Ensure user is owner
        if (gig.ownerId.toString() !== req.user.id) {
            return res.status(403).json({ success: false, error: 'Not authorized to view bids for this gig' });
        }

        const bids = await Bid.find({ gigId: req.params.gigId })
            .populate('freelancerId', 'name email');

        res.status(200).json({
            success: true,
            count: bids.length,
            data: bids
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Hire a freelancer for a bid
// @route   PATCH /api/bids/:bidId/hire
// @access  Private
exports.hireFreelancer = async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const bid = await Bid.findById(req.params.bidId).session(session);
        if (!bid) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).json({ success: false, error: 'Bid not found' });
        }

        const gig = await Gig.findById(bid.gigId).session(session);
        if (!gig) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).json({ success: false, error: 'Gig not found' });
        }

        // Verify ownership
        if (gig.ownerId.toString() !== req.user.id) {
            await session.abortTransaction();
            session.endSession();
            return res.status(403).json({ success: false, error: 'Not authorized to hire for this gig' });
        }

        if (gig.status !== 'open') {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ success: false, error: 'Gig is already assigned or closed' });
        }

        // 1. Update Gig Status
        gig.status = 'assigned';
        await gig.save({ session });

        // 2. Update Selected Bid Status
        bid.status = 'hired';
        await bid.save({ session });

        // 3. Reject all other bids for this gig
        await Bid.updateMany(
            { gigId: gig._id, _id: { $ne: bid._id } },
            { status: 'rejected' },
            { session }
        );

        await session.commitTransaction();
        session.endSession();

        // 4. Real-time Notification
        try {
            const io = getIo();
            // Emit to the specific freelancer room
            io.to(bid.freelancerId.toString()).emit('notification', {
                message: `You have been hired for ${gig.title}`,
                gigId: gig._id,
                gigTitle: gig.title
            });
        } catch (socketError) {
            console.error('Socket notification failed:', socketError);
            // Don't fail the request if socket fails
        }

        res.status(200).json({
            success: true,
            data: { gig, bid }
        });

    } catch (err) {
        await session.abortTransaction();
        session.endSession();
        next(err);
    }
};
