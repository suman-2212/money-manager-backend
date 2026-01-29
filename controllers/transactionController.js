const Transaction = require('../models/Transaction');

// Get all transactions with filters
exports.getAllTransactions = async (req, res) => {
    try {
        const { type, category, division, startDate, endDate, limit } = req.query;

        // Build query
        const query = {};
        if (type) query.type = type;
        if (category) query.category = category;
        if (division) query.division = division;

        // Date range filter
        if (startDate || endDate) {
            query.date = {};
            if (startDate) query.date.$gte = new Date(startDate);
            if (endDate) query.date.$lte = new Date(endDate);
        }

        // Execute query
        let queryBuilder = Transaction.find(query).sort({ date: -1, createdAt: -1 });

        if (limit) {
            queryBuilder = queryBuilder.limit(parseInt(limit));
        }

        const transactions = await queryBuilder;

        res.json({
            success: true,
            count: transactions.length,
            transactions,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching transactions',
            error: error.message,
        });
    }
};

// Get single transaction
exports.getTransactionById = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transaction not found',
            });
        }

        res.json({
            success: true,
            transaction,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching transaction',
            error: error.message,
        });
    }
};

// Create transaction
exports.createTransaction = async (req, res) => {
    try {
        const { type, amount, category, division, description, date } = req.body;

        // Validation
        if (!type || !amount || !category) {
            return res.status(400).json({
                success: false,
                message: 'Type, amount, and category are required',
            });
        }

        const transaction = await Transaction.create({
            type,
            amount,
            category,
            division: division || 'personal',
            description,
            date: date || new Date(),
        });

        res.status(201).json({
            success: true,
            message: 'Transaction created successfully',
            transaction,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating transaction',
            error: error.message,
        });
    }
};

// Update transaction (with 12-hour restriction)
exports.updateTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transaction not found',
            });
        }

        // Check 12-hour restriction
        const hoursSinceCreation = (Date.now() - transaction.createdAt) / (1000 * 60 * 60);
        if (hoursSinceCreation > 12) {
            return res.status(403).json({
                success: false,
                message: 'Cannot edit transaction after 12 hours',
            });
        }

        // Update fields
        const { amount, category, division, description, date } = req.body;

        if (amount !== undefined) transaction.amount = amount;
        if (category) transaction.category = category;
        if (division) transaction.division = division;
        if (description !== undefined) transaction.description = description;
        if (date) transaction.date = date;

        await transaction.save();

        res.json({
            success: true,
            message: 'Transaction updated successfully',
            transaction,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating transaction',
            error: error.message,
        });
    }
};

// Delete transaction
exports.deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findByIdAndDelete(req.params.id);

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transaction not found',
            });
        }

        res.json({
            success: true,
            message: 'Transaction deleted successfully',
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting transaction',
            error: error.message,
        });
    }
};
