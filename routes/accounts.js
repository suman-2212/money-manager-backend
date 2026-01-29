const express = require('express');
const router = express.Router();
const {
    getAllAccounts,
    transferBetweenAccounts,
} = require('../controllers/accountController');

// Routes
router.get('/', getAllAccounts);
router.post('/transfer', transferBetweenAccounts);

module.exports = router;
