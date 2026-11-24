const Bid = require('../models/Bid');
const Gig = require('../models/Gig');
const mongoose = require('mongoose');
const { getIo } = require('../config/socket');

// @desc    Submit a bid for a gig
// @route   POST /api/bids
// @access  Private
exports.createBid = async (req, res, next) => {
    try {
        if (req.user.role !== 'freelancer') {
            return res.status(403).json({ success: false, error: 'Only freelancers can submit bids' });
        }

        const { gigId, message, price } = req.body;

        if (!gigId || !message || price === undefined) {
            return res.status(400).json({ success: false, error: 'Please provide gigId, message, and price' });
        }

        if (Number(price) <= 0) {
            return res.status(400).json({ success: false, error: 'Bid price must be greater than 0' });
        }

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

        // Prevent duplicate bidding by the same freelancer
        const existingBid = await Bid.findOne({ gigId, freelancerId: req.user.id });
        if (existingBid) {
            return res.status(400).json({ success: false, error: 'You have already submitted a bid for this gig' });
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
    try {
        const bid = await Bid.findById(req.params.bidId);
        if (!bid) {
            return res.status(404).json({ success: false, error: 'Bid not found' });
        }

        const gig = await Gig.findById(bid.gigId);
        if (!gig) {
            return res.status(404).json({ success: false, error: 'Gig not found' });
        }

        // Verify ownership
        if (gig.ownerId.toString() !== req.user.id) {
            return res.status(403).json({ success: false, error: 'Not authorized to hire for this gig' });
        }

        if (gig.status !== 'open') {
            return res.status(400).json({ success: false, error: 'Gig is already assigned or closed' });
        }

        const executeUpdates = async (session) => {
            const opts = session ? { session } : {};

            const updatedGig = await Gig.findOneAndUpdate(
                { _id: gig._id, status: 'open' },
                { status: 'assigned' },
                { new: true, ...opts }
            );

            if (!updatedGig) {
                return { error: 'Gig is already assigned or closed', status: 400 };
            }

            bid.status = 'hired';
            await bid.save(opts);

            await Bid.updateMany(
                { gigId: gig._id, _id: { $ne: bid._id } },
                { status: 'rejected' },
                opts
            );

            return { updatedGig };
        };

        let session = null;
        let updatedGig;

        try {
            session = await mongoose.startSession();
            session.startTransaction();

            const result = await executeUpdates(session);
            if (result.error) {
                await session.abortTransaction();
                session.endSession();
                return res.status(result.status).json({ success: false, error: result.error });
            }

            await session.commitTransaction();
            session.endSession();
            updatedGig = result.updatedGig;
        } catch (transError) {
            if (session) {
                try {
                    await session.abortTransaction();
                } catch (_) {}
                session.endSession();
            }

            // Check if error is due to transactions not supported in standalone dev mode
            const isUnsupported =
                transError.code === 20 ||
                (transError.message && (
                    transError.message.includes('replica set') ||
                    transError.message.includes('Transaction numbers are only allowed') ||
                    transError.message.includes('standalone')
                ));

            if (isUnsupported) {
                // Graceful fallback if transactions aren't supported in standalone dev mode
                const result = await executeUpdates(null);
                if (result.error) {
                    return res.status(result.status).json({ success: false, error: result.error });
                }
                updatedGig = result.updatedGig;
            } else {
                throw transError;
            }
        }

        // 4. Real-time Notification
        try {
            const io = getIo();
            // Emit to the specific freelancer room
            io.to(bid.freelancerId.toString()).emit('notification', {
                message: `You have been hired for ${updatedGig.title}`,
                gigId: updatedGig._id,
                gigTitle: updatedGig.title
            });
        } catch (socketError) {
            console.error('Socket notification failed:', socketError);
            // Don't fail the request if socket fails
        }

        res.status(200).json({
            success: true,
            data: { gig: updatedGig, bid }
        });

    } catch (err) {
        next(err);
    }
};

// @desc    Get current freelancer's submitted bids
// @route   GET /api/bids/my-bids
// @access  Private
exports.getMyBids = async (req, res, next) => {
    try {
        const bids = await Bid.find({ freelancerId: req.user.id })
            .populate({
                path: 'gigId',
                populate: { path: 'ownerId', select: 'name email' }
            });

        res.status(200).json({
            success: true,
            count: bids.length,
            data: bids
        });
    } catch (err) {
        next(err);
    }
};
