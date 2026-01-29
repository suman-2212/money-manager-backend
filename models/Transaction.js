const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['income', 'expense'],
        required: true,
    },
    amount: {
        type: Number,
        required: true,
        min: 0,
    },
    category: {
        type: String,
        required: true,
    },
    division: {
        type: String,
        enum: ['personal', 'office'],
        default: 'personal',
    },
    description: {
        type: String,
        maxlength: 100,
    },
    date: {
        type: Date,
        required: true,
        default: Date.now,
    },
}, {
    timestamps: true, // Adds createdAt and updatedAt
});

// Index for faster queries
transactionSchema.index({ type: 1, date: -1 });
transactionSchema.index({ category: 1 });
transactionSchema.index({ division: 1 });

module.exports = mongoose.model('Transaction', transactionSchema);
