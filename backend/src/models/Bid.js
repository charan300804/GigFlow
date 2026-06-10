const mongoose = require('mongoose');

const bidSchema = new mongoose.Schema({
    gigId: {
        type: mongoose.Schema.ObjectId,
        ref: 'Gig',
        required: true
    },
    freelancerId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    message: {
        type: String,
        required: [true, 'Please add a message with your bid'],
        maxlength: [500, 'Message cannot be more than 500 characters']
    },
    price: {
        type: Number,
        required: [true, 'Please add your price']
    },
    status: {
        type: String,
        enum: ['pending', 'hired', 'rejected'],
        default: 'pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Bid', bidSchema);
