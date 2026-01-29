const Account = require('../models/Account');

// Get all accounts
exports.getAllAccounts = async (req, res) => {
    try {
        const accounts = await Account.find().sort({ createdAt: -1 });

        res.json({
            success: true,
            count: accounts.length,
            accounts,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching accounts',
            error: error.message,
        });
    }
};

// Transfer between accounts
exports.transferBetweenAccounts = async (req, res) => {
    try {
        const { fromAccountId, toAccountId, amount } = req.body;

        // Validation
        if (!fromAccountId || !toAccountId || !amount) {
            return res.status(400).json({
                success: false,
                message: 'From account, to account, and amount are required',
            });
        }

        if (amount <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Amount must be greater than 0',
            });
        }

        // Get accounts
        const fromAccount = await Account.findById(fromAccountId);
        const toAccount = await Account.findById(toAccountId);

        if (!fromAccount || !toAccount) {
            return res.status(404).json({
                success: false,
                message: 'One or both accounts not found',
            });
        }

        // Check sufficient balance
        if (fromAccount.balance < amount) {
            return res.status(400).json({
                success: false,
                message: 'Insufficient balance in source account',
            });
        }

        // Perform transfer
        fromAccount.balance -= amount;
        toAccount.balance += amount;

        await fromAccount.save();
        await toAccount.save();

        res.json({
            success: true,
            message: 'Transfer completed successfully',
            fromAccount,
            toAccount,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error processing transfer',
            error: error.message,
        });
    }
};
